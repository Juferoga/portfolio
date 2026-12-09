export const THEME_KEY = "tema-v2";
export const THEMES = ["", "theme-green", "theme-amber", "theme-l2m"] as const;
export const L2M_THEME = "theme-l2m";
export const PREVIEW_CLASS = "l2m-preview";

const CLASSES = THEMES.filter(Boolean) as string[];

export function currentTheme(): string {
  return CLASSES.find((c) => document.body.classList.contains(c)) ?? "";
}

export function themeSource(): HTMLElement {
  return document.body.classList.contains(L2M_THEME) ? document.documentElement : document.body;
}

export function syncL2mButtons(): void {
  const on = String(document.body.classList.contains(L2M_THEME));
  document.querySelectorAll(".l2m-skin-btn").forEach((b) => b.setAttribute("aria-pressed", on));
}

export function applyTheme(cls: string): void {
  const body = document.body;
  body.classList.remove(PREVIEW_CLASS, ...CLASSES);
  if (cls) body.classList.add(cls);
  try { localStorage.setItem(THEME_KEY, cls); } catch {}
  syncL2mButtons();
}

export function restoreTheme(): void {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved && CLASSES.includes(saved)) document.body.classList.add(saved);
  } catch {}
  syncL2mButtons();
}

let previous = "";
let live: HTMLElement | null = null;

function announce(on: boolean): void {
  if (!live) {
    live = document.createElement("div");
    live.className = "sr-only";
    live.setAttribute("role", "status");
    document.body.appendChild(live);
  }
  const en = document.documentElement.lang === "en";
  live.textContent = on
    ? (en ? "L2M design applied to the whole page" : "Diseño L2M aplicado a toda la página")
    : (en ? "L2M design removed" : "Diseño L2M quitado");
}

export function toggleL2m(): void {
  const active = currentTheme() === L2M_THEME;
  if (active) applyTheme(previous === L2M_THEME ? "" : previous);
  else { previous = currentTheme(); applyTheme(L2M_THEME); }
  announce(!active);
}

export function initL2mCard(): void {
  const body = document.body;
  const canHover = window.matchMedia("(hover: hover)");

  document.addEventListener("pointerover", (e) => {
    const on =
      e.pointerType === "mouse" &&
      canHover.matches &&
      !body.classList.contains(L2M_THEME) &&
      !!(e.target as Element).closest?.(".l2m");
    body.classList.toggle(PREVIEW_CLASS, on);
  });

  document.addEventListener("pointerout", (e) => {
    if (!e.relatedTarget) body.classList.remove(PREVIEW_CLASS);
  });

  document.addEventListener("click", (e) => {
    const target = e.target as Element;
    const card = target.closest?.(".l2m");
    if (!card || target.closest("a")) return;
    if (!target.closest(".l2m-skin-btn") && window.getSelection()?.toString()) return;
    toggleL2m();
  });
}
