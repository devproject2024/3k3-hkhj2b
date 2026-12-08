import { useState, type FormEvent } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { Btn, Eyebrow, Fade, Heading, MaskImage, Shape } from "../components/ui";
import { TLink } from "../components/Transition";

type Person = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  photo?: string;
  founder?: boolean;
  sample?: boolean;
  idea?: string;
  principles?: string[];
};

export const people = Object.values(import.meta.glob<Person>("../content/people/*.json", { eager: true, import: "default" }))
  .sort((a, b) => Number(!!b.founder) - Number(!!a.founder) || a.name.localeCompare(b.name));

function PersonArt({ person }: { person: Person }) {
  if (person.photo) return <MaskImage src={person.photo} alt={person.name} reveal="up" className="aspect-square rounded-t-full" />;
  return (
    <div aria-hidden="true" className="relative grid aspect-square place-items-center overflow-hidden rounded-t-full bg-bg2">
      <Shape k={person.founder ? "arch" : "quarter"} className="absolute h-[66%] w-[66%] bg-accent opacity-80 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:-rotate-12 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:-rotate-12" />
      <span className="relative font-display text-4xl font-bold text-[var(--accent-ink)] md:text-6xl">{person.name.split(/\s+/).slice(0, 2).map(word => word[0]).join("")}</span>
    </div>
  );
}

export function PeopleSection({ founders = false }: { founders?: boolean }) {
  const entries = founders ? people.filter(person => person.founder) : people;
  return (
    <section className={founders ? "mx-auto max-w-[1500px] px-5 py-24 md:px-10" : "mt-24"} aria-labelledby="people-title">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        {founders
          ? <h2 id="people-title" className="t-lg"><Heading as="span">Meet the founders</Heading></h2>
          : <h3 id="people-title" className="t-lg"><Heading as="span">People</Heading></h3>}
        {!founders && <AddPerson />}
      </div>
      <ul className={founders ? "grid gap-5 sm:grid-cols-2" : "grid grid-cols-2 gap-5 md:grid-cols-4"}>
        {entries.map((person, i) => (
          <Fade as="li" key={person.slug} delay={Math.min(i, 5) * 0.06} y={18}>
            <TLink to={"/people/" + person.slug} className="group block">
              <div className={founders ? "max-w-xs" : undefined}><PersonArt person={person} /></div>
              <div className="mt-4 flex items-start justify-between gap-2 border-b pb-4 hairline">
                <div>
                  <p className="font-semibold">{person.name}</p>
                  <p className="text-sm">{person.role}</p>
                  {person.sample && <p className="mono mt-2 opacity-70">Fictional profile</p>}
                </div>
                <ArrowUpRight aria-hidden="true" size={18} className="shrink-0 text-accent motion-safe:transition-transform motion-safe:group-hover:-translate-y-1" />
              </div>
              {founders && <p className="mt-4 max-w-md">{person.idea || person.bio}</p>}
            </TLink>
          </Fade>
        ))}
      </ul>
    </section>
  );
}

function AddPerson() {
  const [error, setError] = useState("");
  const [downloaded, setDownloaded] = useState(false);
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) || "").trim();
    const name = value("name");
    const slug = value("slug");
    const role = value("role");
    const bio = value("bio");
    if (!name || !role || !bio || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || people.some(person => person.slug === slug)) {
      setDownloaded(false);
      setError("Fill in each field and choose a unique profile URL slug.");
      return;
    }
    const link = document.createElement("a");
    link.href = "data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ name, slug, role, bio, founder: data.has("founder") }, null, 2));
    link.download = slug + ".json";
    link.click();
    setError("");
    setDownloaded(true);
  }
  return (
    <details className="group w-full">
      <summary className="ml-auto flex w-fit cursor-pointer list-none items-center gap-2 rounded-lg border border-current px-3 py-2 text-sm hover:bg-ink hover:text-bg motion-safe:transition-colors">
        <Plus size={16} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-open:rotate-45" /> Add person
      </summary>
      <form onSubmit={save} className="content-panel mt-4 grid gap-4 rounded-2xl border bg-surface p-5 hairline sm:grid-cols-2">
        <p className="text-sm sm:col-span-2">Create a profile file. To publish it, add the downloaded JSON to <code>src/content/people/</code> and rebuild the site.</p>
        <label className="grid gap-1">Name<input name="name" required maxLength={80} className="rounded-lg border p-2 hairline" /></label>
        <label className="grid gap-1">Role<input name="role" required maxLength={120} className="rounded-lg border p-2 hairline" /></label>
        <label className="grid gap-1">Profile URL slug<input name="slug" required maxLength={80} placeholder="e.g. alex-smith" className="rounded-lg border p-2 hairline" /></label>
        <label className="flex items-center gap-2"><input type="checkbox" name="founder" /> Show on Founders</label>
        <label className="grid gap-1 sm:col-span-2">Short bio<textarea name="bio" rows={4} required maxLength={2000} className="rounded-lg border p-2 hairline" /></label>
        {error && <p role="alert" className="sm:col-span-2">{error}</p>}
        {downloaded && <p role="status" className="sm:col-span-2">Profile file prepared for download.</p>}
        <div><Btn type="submit" size="sm">Download profile</Btn></div>
      </form>
    </details>
  );
}

export function PersonPage({ person }: { person: Person }) {
  return (
    <article className="mx-auto max-w-[1350px] px-5 pb-24 pt-32 md:px-10">
      <TLink to={person.founder ? "/founders" : "/about"} className="tlink">← {person.founder ? "Founders" : "About"}</TLink>
      <div className="mt-10 grid items-start gap-10 md:grid-cols-[3fr_2fr]">
        <div>
          <Eyebrow>{person.sample ? "Fictional profile" : "ARQUENOX team"}</Eyebrow>
          <h1 className="t-xl my-5"><Heading as="span" scroll={false}>{person.name}</Heading></h1>
          <p className="serif t-md text-accent">{person.role}</p>
          <Fade y={16} className="mt-7"><p className="t-lead">{person.bio}</p></Fade>
        </div>
        <Fade y={24}><PersonArt person={person} /></Fade>
      </div>
      {person.idea && <Fade as="section" className="mt-12 rounded-tr-[4rem] bg-bg2 p-7 md:p-10"><h2 className="t-md">The idea</h2><p className="t-lead mt-4">{person.idea}</p></Fade>}
      {!!person.principles?.length && <Fade as="section" className="mt-12"><h2 className="t-md mb-5">Principles</h2><ul>{person.principles.map(principle => <li key={principle} className="border-t py-4 hairline">{principle}</li>)}</ul></Fade>}
    </article>
  );
}
