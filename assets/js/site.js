/* Bayesian Models for Machine Learning — site behaviour.
   Builds the sidebar, the "On this page" contents, previous/next links,
   renders math with KaTeX, and handles the light/dark switch.
   To add, rename or reorder chapters, edit NAV below: every page updates. */

const SITE_TITLE = "Bayesian Models for Machine Learning";

const NAV = [
  { part: "I", name: "Bayesian Foundations", chapters: [
    { slug: "bayesian-inference", title: "Bayesian Inference from Scratch" },
    { slug: "bayesian-linear-regression", title: "Bayesian Linear Regression" },
  ]},
  { part: "II", name: "Inference and Uncertainty", chapters: [
    { slug: "gaussian-processes", title: "Gaussian Processes and Bayesian Optimization" },
    { slug: "approximate-inference", title: "Approximate Inference and the ELBO" },
    { slug: "neural-network-uncertainty", title: "Uncertainty in Neural Networks" },
    { slug: "calibration-conformal", title: "Calibration and Conformal Prediction" },
  ]},
  { part: "III", name: "Latent Variables and VAEs", chapters: [
    { slug: "mixtures-em-topic-models", title: "Mixture Models, EM, and Topic Models" },
    { slug: "variational-autoencoders", title: "Variational Autoencoders" },
  ]},
  { part: "IV", name: "Diffusion and Large Language Models", chapters: [
    { slug: "hierarchical-vaes-diffusion", title: "From Hierarchical VAEs to Diffusion" },
    { slug: "diffusion-in-practice", title: "Diffusion in Practice" },
    { slug: "llm-uncertainty", title: "Uncertainty in Large Language Models" },
  ]},
];

const KATEX_MACROS = {
  "\\E": "\\mathbb{E}",
  "\\Var": "\\operatorname{Var}",
  "\\Cov": "\\operatorname{Cov}",
  "\\KL": "\\operatorname{KL}",
  "\\ELBO": "\\operatorname{ELBO}",
  "\\N": "\\mathcal{N}",
  "\\R": "\\mathbb{R}",
  "\\D": "\\mathcal{D}",
  "\\argmax": "\\operatorname*{arg\\,max}",
  "\\argmin": "\\operatorname*{arg\\,min}",
  "\\diag": "\\operatorname{diag}",
  "\\tr": "\\operatorname{tr}",
  "\\given": "\\mid",
};

(function () {
  const body = document.body;
  const root = body.dataset.root || "./";
  const page = body.dataset.page || "";
  const flat = NAV.flatMap((p, pi) => p.chapters.map((c, ci) => ({ ...c, part: p, n: 0 })));
  flat.forEach((c, i) => (c.n = i + 1));

  const el = (tag, attrs = {}, html = "") => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (html) e.innerHTML = html;
    return e;
  };
  const href = (slug) => `${root}notes/${slug}.html`;

  /* ---------- theme ---------- */
  function currentTheme() {
    const t = document.documentElement.dataset.theme;
    if (t) return t;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function themeButton() {
    const b = el("button", { class: "theme-toggle", type: "button", "aria-label": "Switch between light and dark" });
    const paint = () => {
      const dark = currentTheme() === "dark";
      b.innerHTML = dark
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg><span>Light</span>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><span>Dark</span>';
    };
    paint();
    b.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("bmml-theme", next); } catch (e) {}
      paint();
    });
    return b;
  }
  document.querySelectorAll("[data-theme-slot]").forEach((s) => s.appendChild(themeButton()));

  /* ---------- sidebar ---------- */
  const sidebar = document.getElementById("sidebar");
  if (sidebar) {
    const head = el("div", { class: "sb-head" });
    head.appendChild(el("a", { class: "sb-brand", href: `${root}index.html` },
      `<span class="sb-mark" aria-hidden="true">p(θ|𝒟)</span><span class="sb-title">${SITE_TITLE}</span>`));
    sidebar.appendChild(head);

    const top = el("ul", { class: "sb-top" });
    [["index", "Home", `${root}index.html`], ["syllabus", "Syllabus", `${root}syllabus.html`], ["notes", "All notes", `${root}notes/index.html`]]
      .forEach(([k, label, url]) => {
        const li = el("li");
        const a = el("a", { href: url }, label);
        if (page === k) a.classList.add("active");
        li.appendChild(a); top.appendChild(li);
      });
    sidebar.appendChild(top);

    NAV.forEach((p) => {
      const sec = el("div", { class: "sb-part" });
      sec.appendChild(el("p", { class: "sb-part-name" }, `<span>Part ${p.part}</span>${p.name}`));
      const ul = el("ol", { class: "sb-chapters" });
      p.chapters.forEach((c) => {
        const ch = flat.find((f) => f.slug === c.slug);
        const li = el("li");
        const a = el("a", { href: href(c.slug) }, `<span class="sb-num">${ch.n}</span><span>${c.title}</span>`);
        if (page === c.slug) { a.classList.add("active"); a.setAttribute("aria-current", "page"); }
        li.appendChild(a); ul.appendChild(li);
      });
      sec.appendChild(ul);
      sidebar.appendChild(sec);
    });

    const foot = el("div", { class: "sb-foot" });
    foot.appendChild(themeButton());
    sidebar.appendChild(foot);

    // mobile toggle
    const tog = el("button", { class: "menu-toggle", type: "button", "aria-label": "Open navigation", "aria-expanded": "false" },
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>Contents</span>');
    tog.addEventListener("click", () => {
      const open = body.classList.toggle("nav-open");
      tog.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.body.prepend(tog);
    const scrim = el("div", { class: "scrim" });
    scrim.addEventListener("click", () => { body.classList.remove("nav-open"); tog.setAttribute("aria-expanded", "false"); });
    document.body.appendChild(scrim);
  }

  /* ---------- chapter number in kicker ---------- */
  const cur = flat.find((f) => f.slug === page);
  if (cur) {
    const k = document.querySelector(".chapter-head .kicker");
    if (k && !k.querySelector(".ch-num")) k.insertAdjacentHTML("afterbegin", `<span class="ch-num">Chapter ${cur.n}</span>`);
  }

  /* ---------- previous / next ---------- */
  const pager = document.getElementById("pager");
  if (pager && cur) {
    const i = flat.indexOf(cur);
    const prev = flat[i - 1], next = flat[i + 1];
    if (prev) pager.appendChild(el("a", { class: "pg prev", href: href(prev.slug) }, `<span class="pg-dir">Previous</span><span class="pg-title">${prev.n}. ${prev.title}</span>`));
    else pager.appendChild(el("span"));
    if (next) pager.appendChild(el("a", { class: "pg next", href: href(next.slug) }, `<span class="pg-dir">Next</span><span class="pg-title">${next.n}. ${next.title}</span>`));
  }

  /* ---------- heading anchors + on-this-page ---------- */
  const article = document.querySelector("article");
  const toc = document.getElementById("toc");
  if (article) {
    const heads = [...article.querySelectorAll("h2[id], h3[id]")];
    heads.forEach((h) => {
      const a = el("a", { class: "anchor", href: `#${h.id}`, "aria-label": "Link to this section" }, "#");
      h.appendChild(a);
    });
    if (toc && heads.length) {
      toc.appendChild(el("p", { class: "toc-title" }, "On this page"));
      const ul = el("ul");
      heads.forEach((h) => {
        const li = el("li", { class: h.tagName === "H3" ? "toc-h3" : "toc-h2" });
        const text = h.cloneNode(true); text.querySelector(".anchor")?.remove();
        li.appendChild(el("a", { href: `#${h.id}`, "data-target": h.id }, text.innerHTML));
        ul.appendChild(li);
      });
      toc.appendChild(ul);
      const links = [...toc.querySelectorAll("a")];
      const spy = () => {
        let active = heads[0];
        for (const h of heads) if (h.getBoundingClientRect().top < 140) active = h;
        links.forEach((l) => l.classList.toggle("active", l.dataset.target === active.id));
      };
      document.addEventListener("scroll", spy, { passive: true }); spy();
    }
  }

  /* ---------- reading progress ---------- */
  if (article) {
    const bar = el("div", { class: "progress", "aria-hidden": "true" });
    document.body.appendChild(bar);
    const upd = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
    };
    document.addEventListener("scroll", upd, { passive: true }); upd();
  }

  /* ---------- copy buttons on code ---------- */
  document.querySelectorAll("pre.code").forEach((pre) => {
    const b = el("button", { class: "copy", type: "button" }, "Copy");
    b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(pre.querySelector("code").innerText); b.textContent = "Copied"; }
      catch (e) { b.textContent = "Select and copy"; }
      setTimeout(() => (b.textContent = "Copy"), 1600);
    });
    pre.appendChild(b);
  });

  /* ---------- math ---------- */
  function renderMath() {
    if (!window.renderMathInElement) return false;
    window.renderMathInElement(document.body, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false },
      ],
      macros: KATEX_MACROS,
      throwOnError: false,
      strict: "ignore",
      ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option"],
    });
    document.documentElement.classList.add("math-ready");
    return true;
  }
  if (!renderMath()) window.addEventListener("load", renderMath);
})();
