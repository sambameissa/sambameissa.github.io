// Portfolio : filtre « où ai-je utilisé cette compétence ? » et lien e-mail assemblé au clic.
(() => {
  const { labels, lang } = window.CV || { labels: {}, lang: "fr" };
  const msg = (n, p, label) =>
    lang === "fr"
      ? `${label} : ${n} expérience${n > 1 ? "s" : ""}${p ? ` et ${p} projet${p > 1 ? "s" : ""}` : ""}.`
      : `${label}: ${n} role${n > 1 ? "s" : ""}${p ? ` and ${p} project${p > 1 ? "s" : ""}` : ""}.`;

  const career = document.querySelector(".career");
  const chips = [...document.querySelectorAll(".chip")];
  const items = [...document.querySelectorAll(".exp, .proj")];
  const status = document.querySelector(".filter-status");
  let current = null;

  function apply(skill) {
    current = skill;
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.skill === skill)));
    document.body.classList.toggle("is-filtering", !!skill);
    let n = 0;
    let p = 0;
    for (const el of items) {
      const hit = !!skill && (el.dataset.skills || "").split(" ").includes(skill);
      el.classList.toggle("is-hit", hit);
      el.classList.toggle("is-dim", !!skill && !hit);
      if (hit) el.classList.contains("proj") ? p++ : n++;
    }
    if (!status) return;
    status.hidden = !skill;
    if (skill)
      status.querySelector("span").textContent =
        n + p
          ? msg(n, p, labels[skill] || skill)
          : lang === "fr"
            ? `${labels[skill] || skill} : pratiqué dans des projets personnels.`
            : `${labels[skill] || skill}: used in personal projects.`;
    if (skill && matchMedia("(max-width: 900px)").matches) {
      const first = document.querySelector(".exp.is-hit");
      if (first) first.scrollIntoView({ block: "start" });
    }
  }

  chips.forEach((c) => c.addEventListener("click", () => apply(current === c.dataset.skill ? null : c.dataset.skill)));
  status?.querySelector(".clear")?.addEventListener("click", () => apply(null));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && current) apply(null);
  });

  // E-mail : jamais écrit en clair dans le HTML.
  document.querySelectorAll("[data-u]").forEach((a) => {
    a.href = `mailto:${a.dataset.u}@${a.dataset.d}`;
  });
  career?.classList.add("js");
})();
