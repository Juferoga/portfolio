// Legacy2Modern (L2M): migrador de código legado hecho como kata técnica.
// La tarjeta adopta la identidad visual del proyecto ("Monolito": blanco y negro,
// esquinas rectas, etiquetas mono, bordes negros y sombra plana desplazada) para que
// se distinga del resto del portafolio. Se usa en la terminal y en la versión visual.

export const L2M = {
  app: "https://l2m.juferoga.pro",
  docs: "https://docs.l2m.juferoga.pro",
  repo: "https://github.com/Juferoga/l2m",
  video: "https://video.juferoga.pro",
  stack: ["Java · Quarkus", "Rust", "Angular", "GCP", "cosign · SLSA", "Grafana"],
  copy: {
    es: {
      eyebrow: "Kata técnica · GPL-2.0+",
      desc: "Migrador de código legado: lleva COBOL y Delphi a Java, Node.js, Python, Go y Rust y deja rastro de cada línea migrada.",
      infra: "API en Java/Quarkus, motor en Rust y front en Angular. Desplegado en GCP con imágenes firmadas, CD y observabilidad en Grafana.",
      open: "Abrir la app", docs: "Documentación", repo: "Código", video: "Video · 6 min",
      newTab: "(abre en una nueva ventana)",
      skin: "Diseño L2M",
      skinHint: "aplicar a toda la página; púlsalo de nuevo para quitarlo",
    },
    en: {
      eyebrow: "Technical kata · GPL-2.0+",
      desc: "Legacy code migrator: turns COBOL and Delphi into Java, Node.js, Python, Go and Rust and traces every migrated line.",
      infra: "Java/Quarkus API, Rust engine and Angular front end. Deployed on GCP with signed images, CD and Grafana observability.",
      open: "Open the app", docs: "Docs", repo: "Source", video: "Video · 6 min",
      newTab: "(opens in a new window)",
      skin: "L2M design",
      skinHint: "apply to the whole page; press again to remove it",
    },
  },
} as const;

// Isotipo de L2M: tres líneas que pasan de enredadas a ordenadas.
const MARK = `<svg class="l2m-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9h5l4-4h11M2 4h5l4 8h11M2 15h5l4 4h11"/></svg>`;

/** HTML de la tarjeta (textos fijos y de confianza: no requieren escape). */
export function l2mCard(lang: "es" | "en"): string {
  const c = L2M.copy[lang];
  const a = (url: string, label: string, cls = "") =>
    `<a class="l2m-link${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span><span class="sr-only"> ${c.newTab}</span></a>`;
  return `<article class="l2m" lang="${lang}" aria-label="Legacy2Modern">
  <div class="l2m-head"><p class="l2m-eyebrow">${c.eyebrow}</p><button type="button" class="l2m-skin-btn" aria-pressed="false"><span aria-hidden="true">◐</span> ${c.skin}<span class="sr-only"> — ${c.skinHint}</span></button></div>
  <p class="l2m-brand">${MARK}<span>Legacy2Modern</span></p>
  <p class="l2m-desc">${c.desc}</p>
  <p class="l2m-infra">${c.infra}</p>
  <ul class="l2m-stack">${L2M.stack.map((s) => `<li>${s}</li>`).join("")}</ul>
  <div class="l2m-links">${a(L2M.app, c.open, " l2m-primary")}${a(L2M.docs, c.docs)}${a(L2M.video, c.video)}${a(L2M.repo, c.repo)}</div>
</article>`;
}
