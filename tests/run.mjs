// Smoke + behaviour tests. Run with:  npm install && npm test
import jsdom from "jsdom";
const { JSDOM, VirtualConsole, ResourceLoader } = jsdom;
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let failures = 0;
const pass = (m) => console.log("  ok  " + m);
const fail = (m) => { failures++; console.log("  FAIL " + m); };
const check = (cond, msg) => (cond ? pass(msg) : fail(msg));

// Only local files are loaded: remote fonts must not make the tests depend on the network.
const ORIGIN = "http://localhost/";
class LocalOnly extends ResourceLoader {
  fetch(url, options) {
    if (url.startsWith(ORIGIN)) {
      const rel = decodeURIComponent(url.slice(ORIGIN.length).split(/[?#]/)[0]);
      return Promise.resolve(fs.readFileSync(path.join(root, rel)));
    }
    return url.startsWith("file:") ? super.fetch(url, options) : Promise.resolve(Buffer.from(""));
  }
}
const loader = new LocalOnly();

async function load(file, search = "", asFile = false) {
  const errors = [];
  const vc = new VirtualConsole();
  vc.on("jsdomError", (e) => errors.push(e.message));
  vc.on("error", (e) => errors.push(String(e)));
  // Served pages are tested over http; asFile=true reproduces double-clicking the HTML file.
  const url = (asFile ? pathToFileURL(path.join(root, file)).href : ORIGIN + file) + search;
  const dom = await JSDOM.fromFile(path.join(root, file), {
    url, runScripts: "dangerously", resources: loader, pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      w.matchMedia = (q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
      w.scrollTo = () => {};
      w.Element.prototype.scrollIntoView = () => {};
    },
  });
  await new Promise((resolve) => {
    if (dom.window.document.getElementById("main")) return resolve();
    dom.window.document.addEventListener("sitemounted", resolve, { once: true });
    setTimeout(resolve, 4000);
  });
  return { dom, win: dom.window, doc: dom.window.document, errors };
}

const data = (win) => win.Site.data;
const $$ = (doc, sel) => [...doc.querySelectorAll(sel)];

// ---- 1. Every page mounts without errors ---------------------------------
console.log("Pages mount");
const pages = ["index.html", ...fs.readdirSync(path.join(root, "pages")).filter((f) => f.endsWith(".html") && f !== "404.html").map((f) => "pages/" + f)];
for (const f of [...pages, "pages/404.html"]) {
  const q = f.endsWith("/project.html") ? "?slug=law-llm" : f.endsWith("/research-item.html") ? "?slug=stroke-comparative-analysis" : "";
  const { doc, errors } = await load(f, q);
  check(errors.length === 0 && doc.querySelector("#main") && doc.querySelector("#main").children.length > 0, `${f} renders with no script errors${errors.length ? " — " + errors[0] : ""}`);
  check(doc.querySelectorAll("header.site-header nav a").length === 8, `${f} has 8 nav links`);
}

// ---- 2. Data integrity ------------------------------------------------------
console.log("Data");
{
  const { win } = await load("pages/projects.html");
  const d = data(win);
  const slugs = [...d.projects.map((p) => p.slug), ...d.publications.map((p) => p.slug)];
  check(new Set(slugs).size === slugs.length, "all slugs unique");
  for (const s of slugs) check(!!win.Site.art.project[s] || !!win.Site.art.research[s], `artwork exists for ${s}`);
  const assets = [...Object.values(win.Site.art.project), ...Object.values(win.Site.art.research), ...Object.values(win.Site.art.page), win.Site.art.hero, win.Site.art.darkHero];
  check(assets.every((a) => fs.existsSync(path.join(root, a.replace(/^\.\.\//, "")))), "every artwork file exists on disk");
  const f = win.Site.filter;
  check(JSON.stringify(f.projects(d.projects, "genai", "Project").map((p) => p.slug)) === JSON.stringify(["law-llm", "agentops-intelligence", "law-enforcement-documents"]), "genai + Project filter intersects correctly");
  check(JSON.stringify(f.publications(d.publications, "Journal paper").map((p) => p.slug)) === JSON.stringify(["stroke-comparative-analysis"]), "Journal paper filter");
  check(JSON.stringify(f.publications(d.publications, "Conferences").map((p) => p.slug)) === JSON.stringify(["algae-growth-paper"]), "Conferences filter");
  check(JSON.stringify(f.publications(d.publications, "Research datasets").map((p) => p.slug)) === JSON.stringify(["abnormal-high-density-crowds", "queue-waiting-time"]), "Research datasets filter");
  check(d.links.filter((l) => l.label === "Google Scholar")[0].href === "https://scholar.google.com/citations?user=Qos8aDMAAAAJ&hl=en", "Google Scholar link is exact");
  check(Object.keys(d.readingMeta).length === slugs.length, "reading meta for every entry");
}

// ---- 3. Filters (URL-backed) --------------------------------------------------
console.log("Filters");
{
  const { win, doc } = await load("pages/projects.html", "?category=genai&tag=Project");
  check($$(doc, ".project-card").map((e) => e.id).join() === "law-llm,agentops-intelligence,law-enforcement-documents", "projects page honours ?category=&tag=");
  check(doc.querySelector(".filters__status").textContent === "3 projects", "project count is announced");
  const chip = doc.querySelector('a[data-filter="cat-cv"]');
  chip.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true, button: 0 }));
  check(win.location.search.includes("category=cv") && win.location.search.includes("tag=Project"), "clicking a chip updates the URL without reload and keeps the other filter");
  check($$(doc, ".project-card").length > 0 && doc.querySelector('a[data-filter="cat-cv"]').getAttribute("aria-current") === "true", "chip re-renders and is marked current");
  check(doc.querySelectorAll("[aria-pressed]").length === 0, "no invalid aria-pressed on links");
}
{
  // Opened straight from disk: pushState is refused, so the chip must stay a normal link.
  const { win, doc, errors } = await load("pages/projects.html", "?category=genai", true);
  const ev = new win.MouseEvent("click", { bubbles: true, cancelable: true, button: 0 });
  doc.querySelector('a[data-filter="cat-cv"]').dispatchEvent(ev);
  check(!ev.defaultPrevented && errors.length === 0, "on file:// the filter chip falls back to normal navigation without errors");
}
{
  const { doc } = await load("pages/projects.html", "?category=nope");
  check(doc.querySelector(".empty-state p").textContent.includes("doesn’t exist"), "unknown category shows a helpful message");
}
{
  const { doc } = await load("pages/research.html", "?tag=Project");
  check($$(doc, ".research-item").length === 7, "research ignores the project-only tag (shows everything)");
}
{
  const { doc } = await load("pages/research.html", "?tag=Journal%20paper");
  check($$(doc, ".research-item").length === 1 && doc.querySelector(".filters__status").textContent === "1 research entry", "research tag filter + singular label");
  const { doc: all } = await load("pages/research.html");
  const labels = $$(all, ".research-item .project-card__external").map((a) => a.textContent.trim());
  check(labels.includes("Open report (PDF)") && labels.includes("IEEE DataPort"), "report and dataset link labels are accurate");
}
{
  const { doc } = await load("pages/writing.html", "?category=ai&outlet=Blogspot");
  check($$(doc, ".featured-article, .archive__item").length === 2, "writing filters combine");
  const { doc: none } = await load("pages/writing.html", "?category=career&outlet=Blogspot");
  check(!!none.querySelector(".no-results"), "writing shows an empty state when nothing matches");
}

// ---- 4. Content bugs fixed ----------------------------------------------------
console.log("Content");
{
  const { doc } = await load("pages/about.html");
  const text = doc.querySelector(".bio__text").textContent;
  check(text.includes("AI application development") && !text.includes(" ai application"), "'AI' keeps its capitals in the About text");
}
{
  const { doc } = await load("pages/experience.html");
  check($$(doc, ".job__related a").length === 4, "experience links to 4 related projects");
}

// ---- 5. Detail pages ----------------------------------------------------------
console.log("Detail pages");
{
  const { win } = await load("pages/projects.html");
  const d = data(win);
  for (const p of d.projects) {
    const { doc, errors } = await load("pages/project.html", "?slug=" + p.slug);
    const body = doc.querySelector(".reading-article").innerHTML;
    check(errors.length === 0 && doc.querySelector("h1").textContent === p.title && !body.includes("@@MATH") && doc.title.startsWith(p.title), `project/${p.slug}`);
  }
  for (const p of d.publications) {
    const { doc, errors } = await load("pages/research-item.html", "?slug=" + p.slug);
    const body = doc.querySelector(".reading-article").innerHTML;
    check(errors.length === 0 && doc.querySelector("h1").textContent === p.title && !body.includes("@@MATH"), `research/${p.slug}`);
  }
}
{
  const { doc } = await load("pages/project.html", "?slug=agentops-intelligence");
  check(doc.querySelectorAll(".katex").length > 0 && doc.querySelector(".math-block .katex-display"), "display math is rendered with KaTeX");
  const { doc: t } = await load("pages/project.html", "?slug=law-enforcement-documents");
  check(t.querySelectorAll(".table-scroll table").length > 0 && t.querySelector(".table-scroll").getAttribute("tabindex") === "0", "markdown tables render inside a focusable scroll region");
}
{
  const { doc } = await load("pages/project.html", "?slug=nope");
  check(doc.querySelector(".not-found h1").textContent === "404" && doc.querySelector('meta[name="robots"]').content === "noindex", "unknown project shows 404 + noindex");
  const { doc: d2 } = await load("pages/project.html", "?slug=__proto__");
  check(!!d2.querySelector(".not-found"), "prototype-like slug cannot resolve an entry");
  const { doc: d3 } = await load("pages/research-item.html");
  check(!!d3.querySelector(".not-found"), "missing slug shows 404");
}
{
  const { win, doc } = await load("pages/research-item.html", "?slug=crowd-analysis");
  const details = doc.querySelector("details.source-text");
  details.open = true;
  details.dispatchEvent(new win.Event("toggle"));
  await new Promise((r) => setTimeout(r, 800));
  check(doc.querySelector(".source-transcript") && doc.querySelector(".source-transcript").textContent.length > 5000, "source transcript loads lazily on open");
}

// ---- 6. Shell behaviour --------------------------------------------------------
console.log("Shell");
{
  const { win, doc } = await load("index.html");
  check(doc.querySelector('.nav__link[aria-current="page"]').textContent === "Home", "active nav item is marked");
  const btn = doc.querySelector(".site-header__menu-btn");
  btn.click();
  check(!!doc.querySelector(".drawer") && btn.getAttribute("aria-expanded") === "true" && doc.body.classList.contains("is-locked"), "menu opens, locks scroll, sets aria-expanded");
  doc.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await new Promise((r) => setTimeout(r, 450));
  check(!doc.querySelector(".drawer") && !doc.body.classList.contains("is-locked") && btn.getAttribute("aria-expanded") === "false", "Escape closes the menu and unlocks scroll");
  const toggle = doc.querySelector(".site-header__actions .sky-switch__checkbox");
  check(!!toggle && toggle.getAttribute("role") === "switch" && !toggle.checked, "header sky switch renders as an unchecked role=switch checkbox");
  toggle.click();
  check(doc.documentElement.classList.contains("dark") && toggle.checked, "header switch turns dark mode on");
  toggle.click();
  check(!doc.documentElement.classList.contains("dark") && !toggle.checked, "header switch turns it back off");
  win.Site.theme.set(true, false);
  check(toggle.checked, "switch follows theme changes made elsewhere");
  win.Site.theme.set(false, false);
  check(doc.querySelectorAll(".sky-switch").length === 1, "only one theme switch is on the page");
  const foot = doc.querySelector(".site-footer__copyright");
  check(!!foot && foot.textContent.includes(String(new Date().getFullYear())) && foot.textContent.includes("Sanjeeb Tiwary"), "footer shows the copyright line");
  check(doc.querySelectorAll(".site-footer__inspiration a").length >= 7, "footer credits the Uiverse.io authors");
  const img = doc.querySelector("img.avatar");
  img.dispatchEvent(new win.Event("error"));
  check(!!doc.querySelector(".avatar--fallback"), "missing portrait falls back to initials");
}

// ---- 7. Links and assets resolve from both the root and /pages -----------------
console.log("Links");
{
  const bad = [];
  for (const f of pages) {
    const q = f.endsWith("/project.html") ? "?slug=law-llm" : f.endsWith("/research-item.html") ? "?slug=crowd-analysis" : "";
    const { doc } = await load(f, q);
    const dir = path.dirname(path.join(root, f));
    const refs = [...$$(doc, "a[href]").map((a) => a.getAttribute("href")), ...$$(doc, "img[src]").map((i) => i.getAttribute("src")), ...$$(doc, "link[href]").map((l) => l.getAttribute("href"))];
    for (const href of refs) {
      if (/^(https?:|mailto:|#|data:)/.test(href) || href.includes("assets/docs/")) continue; // PDFs are supplied by the owner
      const file = decodeURIComponent(href.split("?")[0].split("#")[0]);
      if (!fs.existsSync(path.join(dir, file))) bad.push(`${f} -> ${href}`);
    }
  }
  check(bad.length === 0, `every link, image and stylesheet resolves${bad.length ? ": " + bad.slice(0, 4).join(", ") : ""}`);
  const { doc: home } = await load("index.html");
  check(home.querySelector(".nav__link[href='pages/about.html']") && home.querySelector(".brand").getAttribute("href") === "index.html", "root page links into pages/");
  const { doc: about } = await load("pages/about.html");
  check(about.querySelector(".brand").getAttribute("href") === "../index.html" && about.querySelector(".nav__link[href='projects.html']"), "pages link to the root and to each other");
  check(about.querySelector("img.avatar, .avatar--portrait").getAttribute("src") === "../assets/images/sanjeeb-tiwary.png", "asset paths get the ../ prefix inside pages/");
}

// ---- 8. Contact form -------------------------------------------------------------
console.log("Contact form");
{
  const { win, doc, errors } = await load("pages/contact.html");
  const form = doc.querySelector("form.contact-form");
  form.dispatchEvent(new win.Event("submit", { bubbles: true, cancelable: true }));
  const errs = [...doc.querySelectorAll(".field__error")].map((e) => e.textContent);
  check(errs.every(Boolean) && doc.activeElement.name === "name", "empty submit shows 3 errors and focuses the first field");
  form.elements.name.value = "Asha"; form.elements.email.value = "not-an-email"; form.elements.message.value = "Hello there, nice site!";
  form.dispatchEvent(new win.Event("submit", { bubbles: true, cancelable: true }));
  check(form.elements.email.getAttribute("aria-invalid") === "true" && form.elements.name.getAttribute("aria-invalid") === "false", "invalid email is flagged, valid fields are cleared");
  check(errors.length === 0, "contact page has no script errors");
}

// ---- 9. Hook Sidebar (project / research "read more" pages) ----------------------
console.log("Hook Sidebar");
{
  const { win, doc, errors } = await load("pages/project.html", "?slug=law-llm");
  const nav = doc.querySelector("nav.hook-sidebar");
  const links = [...doc.querySelectorAll(".hook-sidebar__link")];
  const sections = doc.querySelectorAll(".reading-section").length;
  check(nav && nav.getAttribute("aria-label") === "On this page" && links.length === sections + 1, "sidebar lists every section plus sources");
  // jsdom has no layout (every section reports top 0), so only "exactly one active item" is asserted here.
  check(links.filter((a) => a.getAttribute("aria-current") === "location").length === 1, "exactly one item is marked active on load");
  check(doc.querySelector(".hook-sidebar__rail--active").classList.contains("is-visible"), "accent rail is drawn");
  links[2].dispatchEvent(new win.MouseEvent("mouseenter"));
  check(doc.querySelector(".hook-sidebar__rail--hover").classList.contains("is-visible"), "hover draws the second rail");
  doc.querySelector(".hook-sidebar__list").dispatchEvent(new win.MouseEvent("mouseleave"));
  check(!doc.querySelector(".hook-sidebar__rail--hover").classList.contains("is-visible"), "hover rail hides on leave");
  links[2].dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true }));
  check(links[2].getAttribute("aria-current") === "location" && links[0].getAttribute("aria-current") === null, "clicking moves the active marker");
  check(errors.length === 0, "no script errors");
  const { doc: r } = await load("pages/research-item.html", "?slug=crowd-analysis");
  check(!!r.querySelector("nav.hook-sidebar"), "research read-more pages use it too");
  check(!!doc.querySelector('.site-footer__credit a[href="https://www.rareui.com/components/hooksidebar"]'), "footer credits Rare UI with a link");
}

console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
