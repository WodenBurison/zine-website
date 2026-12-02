/* Renders the catalog from js/zines.js. You shouldn't need to edit this file
   to add zines; edit js/zines.js instead. */
(function () {
  "use strict";

  const site = window.SITE || {};
  const zines = (window.ZINES || []).slice().sort((a, b) =>
    String(b.released || "").localeCompare(String(a.released || ""))
  );

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  const DL_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 20h16"/></svg>';
  const EXT_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg>';

  /* ---------- Download links ----------
     Local files (files/x.pdf) download directly. Cloud share links are
     rewritten to their direct-download form where the service allows it. */
  function directUrl(url) {
    const u = String(url || "").trim();
    // Google Drive: .../file/d/ID/view?... or ...open?id=ID
    const g = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=)([\w-]+)/);
    if (g) return `https://drive.google.com/uc?export=download&id=${g[1]}`;
    // Dropbox: ?dl=0 -> ?dl=1
    if (/dropbox\.com\//.test(u)) {
      if (/[?&]dl=0/.test(u)) return u.replace(/([?&])dl=0/, "$1dl=1");
      if (!/[?&]dl=1/.test(u)) return u + (u.includes("?") ? "&" : "?") + "dl=1";
    }
    return u;
  }

  function dlLink(url, cls, label) {
    const href = esc(directUrl(url));
    const external = /^https?:\/\//i.test(url);
    const attrs = external ? 'target="_blank" rel="noopener"' : "download";
    return `<a class="${cls}" href="${href}" ${attrs}>${DL_ICON}${label}</a>`;
  }

  /* ---------- Site text ---------- */
  function renderSite() {
    if (site.title) {
      $("#site-title").textContent = site.title;
      document.title = site.title;
    }
    if (site.kicker) $("#site-kicker").textContent = site.kicker;
    $("#site-tagline").textContent = site.tagline || "";
    const meta = document.querySelector('meta[name="description"]');
    if (meta && site.tagline) meta.setAttribute("content", site.tagline);

    $("#site-links").innerHTML = (site.links || [])
      .map((l) => `<a href="${esc(l.url)}" rel="me noopener" target="_blank">${esc(l.label)}</a>`)
      .join("");

    $("#about-text").innerHTML = (site.about || []).map((p) => `<p>${esc(p)}</p>`).join("");
    $("#footer-text").textContent =
      site.footer || `© ${new Date().getFullYear()} ${site.author || ""}`.trim();
  }

  /* ---------- Filters ---------- */
  const state = { q: "", tag: null };

  const allTags = [...new Set(zines.flatMap((z) => z.tags || []))].sort();

  function renderTags() {
    const el = $("#tag-filter");
    if (!allTags.length) return;
    el.innerHTML =
      `<button class="tag-btn" type="button" data-tag="" aria-pressed="true">All</button>` +
      allTags
        .map((t) => `<button class="tag-btn" type="button" data-tag="${esc(t)}" aria-pressed="false">${esc(t)}</button>`)
        .join("");
    el.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tag]");
      if (!btn) return;
      state.tag = btn.dataset.tag || null;
      el.querySelectorAll("[data-tag]").forEach((b) =>
        b.setAttribute("aria-pressed", String(b === btn))
      );
      renderGrid();
    });
  }

  function matches(z) {
    if (state.tag && !(z.tags || []).includes(state.tag)) return false;
    if (!state.q) return true;
    const hay = [z.title, z.tagline, z.system, ...(z.tags || []), ...(z.description || [])]
      .join(" ")
      .toLowerCase();
    return state.q.split(/\s+/).every((w) => hay.includes(w));
  }

  function facts(z) {
    return [z.system, z.pages && `${z.pages} pages`].filter(Boolean).join(" · ");
  }

  /* ---------- Grid ---------- */
  function renderGrid() {
    const list = zines.filter(matches);
    $("#grid").innerHTML = list
      .map(
        (z) => `
      <li class="card">
        <button class="cover-btn" type="button" data-open="${esc(z.slug)}" aria-label="Details for ${esc(z.title)}">
          <img src="${esc(z.cover)}" alt="" loading="lazy" width="296" height="420">
        </button>
        <div class="card-meta">
          <h3><button type="button" data-open="${esc(z.slug)}">${esc(z.title)}</button></h3>
          ${z.tagline ? `<p class="sub">${esc(z.tagline)}</p>` : ""}
          <p class="facts">${esc(facts(z))}</p>
          ${
            z.file
              ? dlLink(z.file, "btn dl", "Download")
              : ""
          }
        </div>
      </li>`
      )
      .join("");
    $("#empty").hidden = list.length > 0;
    const n = list.length;
    $("#count").textContent =
      n === zines.length ? `${n} zine${n === 1 ? "" : "s"}` : `Showing ${n} of ${zines.length}`;
  }

  /* ---------- Detail dialog ---------- */
  const dialog = $("#detail");

  function openZine(slug, push = true) {
    const z = zines.find((x) => x.slug === slug);
    if (!z) return;

    const rows = [
      ["System", z.system],
      ["Pages", z.pages],
      ["Format", z.format],
      ["Released", z.released],
      ["License", z.license],
      ["Size", z.size],
    ].filter(([, v]) => v);

    const buttons = [];
    if (z.file) buttons.push(dlLink(z.file, "btn", "Download PDF"));
    /*if (z.printFile)
      buttons.push(dlLink(z.printFile, "btn alt", "Print version"));
    (z.extraLinks || []).forEach((l) =>
      buttons.push(`<a class="btn alt" href="${esc(l.url)}" target="_blank" rel="noopener">${EXT_ICON}${esc(l.label)}</a>`)
    );*/

    const previews = (z.previews || []).length
      ? `<div class="preview"><h3>Inside</h3><div class="preview-strip">${z.previews
          .map((p, i) => `<a href="${esc(p)}" target="_blank" rel="noopener"><img src="${esc(p)}" alt="Page preview ${i + 1}" loading="lazy"></a>`)
          .join("")}</div></div>`
      : "";

    $("#detail-body").innerHTML = `
      <div class="detail-cover"><img src="${esc(z.cover)}" alt="Cover of ${esc(z.title)}"></div>
      <div>
        <h2 id="detail-title">${esc(z.title)}</h2>
        ${z.tagline ? `<p class="sub">${esc(z.tagline)}</p>` : ""}
        <div class="desc">${(z.description || []).map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        ${rows.length ? `<dl class="spec">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>` : ""}
        ${(z.tags || []).length ? `<ul class="chips">${z.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        <div class="actions">${buttons.join("")}</div>
        ${previews}
      </div>`;

    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    document.title = `${z.title} · ${site.title || "Zines"}`;
    if (push && location.hash !== `#zine/${z.slug}`) history.pushState(null, "", `#zine/${z.slug}`);
  }

  function closeZine() {
    if (dialog.open) dialog.close();
  }

  dialog.addEventListener("close", () => {
    document.title = site.title || "Zines";
    if (location.hash.startsWith("#zine/")) history.replaceState(null, "", location.pathname + location.search);
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest("[data-close]")) closeZine();
  });

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-open]");
    if (t) openZine(t.dataset.open);
  });

  function route() {
    const m = location.hash.match(/^#zine\/(.+)$/);
    if (m) openZine(decodeURIComponent(m[1]), false);
    else closeZine();
  }
  window.addEventListener("popstate", route);

  /* ---------- Search ---------- */
  $("#search").addEventListener("input", (e) => {
    state.q = e.target.value.trim().toLowerCase();
    renderGrid();
  });

  renderSite();
  renderTags();
  renderGrid();
  route();
})();
