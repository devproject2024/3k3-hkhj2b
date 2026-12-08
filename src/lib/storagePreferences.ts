const choiceKey = "arquenox-cookie-choice-v1";
const themeKey = "tessera-theme";

export function readStorageChoice() {
  try {
    const choice = localStorage.getItem(choiceKey);
    return choice === "allow" || choice === "reject" ? choice : null;
  } catch {
    return null;
  }
}

export function saveStorageChoice(choice: "allow" | "reject", theme: string) {
  try {
    localStorage.setItem(choiceKey, choice);
    if (choice === "allow") localStorage.setItem(themeKey, theme);
    else localStorage.removeItem(themeKey);
  } catch {
    // The banner can still close for this visit if the browser blocks storage.
  }
}

export function rememberTheme(theme: string) {
  try {
    if (readStorageChoice() === "allow") localStorage.setItem(themeKey, theme);
  } catch {
    // Theme changes still apply for the current visit.
  }
}
