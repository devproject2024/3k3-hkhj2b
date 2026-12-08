import http from "node:http";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { promisify } from "node:util";

const dataDir = resolve(process.env.DATA_DIR || "data");
mkdirSync(dataDir, { recursive: true, mode: 0o700 });
const db = new DatabaseSync(resolve(dataDir, "accounts.sqlite"));
db.exec(`
  PRAGMA journal_mode=WAL;
  PRAGMA foreign_keys=ON;
  CREATE TABLE IF NOT EXISTS accounts (
    handle TEXT PRIMARY KEY, salt TEXT NOT NULL, digest BLOB NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY, handle TEXT NOT NULL REFERENCES accounts(handle), expires INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expires);
`);
const html = readFileSync(new URL("../dist/index.html", import.meta.url));
const origin = process.env.PUBLIC_ORIGIN && new URL(process.env.PUBLIC_ORIGIN).origin;
const production = process.env.NODE_ENV === "production";
if (production && !origin?.startsWith("https://")) throw new Error("Set PUBLIC_ORIGIN to the public HTTPS origin.");
const cookie = production ? "__Host-arquenox" : "arquenox_session";
const cookieFlags = "; Path=/; HttpOnly; SameSite=Lax" + (production ? "; Secure" : "");
const lifetime = 7 * 86400;
const hash = value => createHash("sha256").update(value).digest("hex");
const derive = promisify(scrypt);
const attempts = new Map();
let hashing = 0;
function limited(key) {
  const now = Date.now();
  let bucket = attempts.get(key);
  if (!bucket || now >= bucket.until) {
    bucket = { hits: 0, until: now + 600_000 };
    attempts.set(key, bucket);
  }
  return ++bucket.hits > 30;
}
setInterval(() => {
  for (const [key, value] of attempts) if (value.until <= Date.now()) attempts.delete(key);
  db.prepare("DELETE FROM sessions WHERE expires <= ?").run(Date.now());
}, 600_000).unref();

function json(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}
async function credentials(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 4096) throw new Error("Request too large");
    chunks.push(chunk);
  }
  const { handle, password } = JSON.parse(Buffer.concat(chunks).toString());
  if (typeof handle !== "string" || typeof password !== "string") throw new Error("Invalid fields");
  return { handle: handle.trim().toLowerCase(), password };
}

const server = http.createServer(async (req, res) => {
  try {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "same-origin");
    res.setHeader("X-Frame-Options", "DENY");
    const path = req.url?.split("?")[0];
    if (req.method === "GET" && (path === "/" || path === "/index.html")) {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(html);
    }
    const raw = (req.headers.cookie || "").split(";").map(s => s.trim()).find(s => s.startsWith(cookie + "="));
    const token = hash(raw?.slice(cookie.length + 1) || "");
    if (req.method === "GET" && path === "/api/session") {
      const session = db.prepare("SELECT handle FROM sessions WHERE token=? AND expires>?").get(token, Date.now());
      return json(res, 200, { handle: session?.handle ?? null });
    }
    if (req.method !== "POST" || !["/api/signup", "/api/login", "/api/logout"].includes(path)) {
      return json(res, 404, { error: "Page unavailable." });
    }
    const expectedOrigin = origin || "http://" + req.headers.host;
    if (req.headers.origin !== expectedOrigin || req.headers["content-type"]?.split(";")[0] !== "application/json") {
      return json(res, 403, { error: "Open the account page on this website and try again." });
    }
    if (path === "/api/logout") {
      db.prepare("DELETE FROM sessions WHERE token=?").run(token);
      res.setHeader("Set-Cookie", cookie + "=; Max-Age=0" + cookieFlags);
      return json(res, 200, { handle: null });
    }
    if (limited("ip:" + req.socket.remoteAddress) || hashing >= 4) {
      return json(res, 429, { error: "Too many requests. Please try again later." });
    }
    let fields;
    try { fields = await credentials(req); }
    catch { return json(res, 400, { error: "Check your username and password." }); }
    const { handle, password } = fields;
    if (!/^[a-z0-9_-]{3,32}$/.test(handle) || password.length < 15 || password.length > 128) {
      return json(res, 400, { error: "Use a valid username and a password of 15–128 characters." });
    }
    if (limited("account:" + handle)) return json(res, 429, { error: "Too many attempts. Please try again later." });
    const signup = path === "/api/signup";
    const existing = db.prepare("SELECT salt, digest FROM accounts WHERE handle=?").get(handle);
    const salt = (!signup && existing?.salt) || randomBytes(16).toString("hex");
    let digest;
    hashing++;
    try { digest = await derive(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 }); }
    finally { hashing--; }
    if (!signup && (!existing || !timingSafeEqual(digest, existing.digest))) {
      return json(res, 401, { error: "Check your username and password." });
    }
    const session = randomBytes(32).toString("hex");
    db.exec("BEGIN");
    try {
      if (signup && !db.prepare("INSERT OR IGNORE INTO accounts VALUES (?,?,?)").run(handle, salt, digest).changes) {
        db.exec("ROLLBACK");
        return json(res, 409, { error: "That username is unavailable. Choose another." });
      }
      db.prepare("DELETE FROM sessions WHERE token=?").run(token);
      db.prepare("INSERT INTO sessions VALUES (?,?,?)").run(hash(session), handle, Date.now() + lifetime * 1000);
      db.exec("COMMIT");
    } catch (error) { db.exec("ROLLBACK"); throw error; }
    res.setHeader("Set-Cookie", cookie + "=" + session + "; Max-Age=" + lifetime + cookieFlags);
    json(res, signup ? 201 : 200, { handle });
  } catch {
    if (!res.headersSent) json(res, 500, { error: "The account service is temporarily unavailable." });
  }
});
server.requestTimeout = 15000;
server.listen(Number(process.env.PORT || 3000), process.env.HOST || "127.0.0.1");
