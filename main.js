const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("statProjects").textContent = PROJECTS.length;

const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function highlightPy(src = "") {
  const rx = /(#[^\n]*|--[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:import|from|as|def|return|if|elif|else|for|in|not|and|or|True|False|None|raise|del|SELECT|FROM|WHERE|GROUP|BY|JOIN|ON|AS|CASE|WHEN|THEN|END|UNION|ALL|CREATE|OR|REPLACE|TEMP|VIEW|SCHEMA|IF|EXISTS|COALESCE|SUM|DISTINCTCOUNT|DIVIDE|MAX|MIN|FULL|OUTER|AND|NOT|NULL|IS|IN|VALUES)\b|\b\d+(?:\.\d+)?\b)/g;
  let out = "", last = 0, m;
  while ((m = rx.exec(src)) !== null) {
    out += esc(src.slice(last, m.index));
    const tok = m[0];
    let cls = "py-n";
    if (tok[0] === "#" || tok.startsWith("--")) cls = "py-c";
    else if (tok[0] === '"' || tok[0] === "'") cls = "py-s";
    else if (/^[A-Za-z]/.test(tok)) cls = "py-k";
    out += `<span class="${cls}">${esc(tok)}</span>`;
    last = rx.lastIndex;
  }
  return out + esc(src.slice(last));
}

function renderVisualBlock(v) {
  const imgs = (v.images || []).map(im => `
    <figure class="chart-card">
      <img src="${esc(im.src)}" alt="${esc(im.caption || v.title || "")}" loading="lazy" />
      ${im.caption ? `<figcaption class="mono">${esc(im.caption)}</figcaption>` : ""}
    </figure>`).join("");
  return `<div class="visual-block">
    ${v.title ? `<div class="visual-title mono">${esc(v.title)}</div>` : ""}
    <div class="visual-grid ${v.layout === "two-col" ? "two-col" : "full"}">${imgs}</div>
    ${v.analysis ? `<p class="visual-analysis">${esc(v.analysis)}</p>` : ""}
  </div>`;
}

function renderTable(t) {
  const ths = t.headers.map(h => `<th>${esc(h)}</th>`).join("");
  const trs = t.rows.map(r => {
    const cells = Array.isArray(r) ? r : r.cells;
    const cls = !Array.isArray(r) && r.cls ? ` class="${esc(r.cls)}"` : "";
    const tds = cells.map(v => {
      const s = String(v);
      if (s === "\u2713") return `<td><span class="cell-yes">\u2713</span></td>`;
      if (s === "\u00d7") return `<td><span class="cell-no">\u00d7</span></td>`;
      return `<td>${esc(s)}</td>`;
    }).join("");
    return `<tr${cls}>${tds}</tr>`;
  }).join("");
  return `<div class="table-block">
    ${t.title ? `<div class="table-title mono">${esc(t.title)}</div>` : ""}
    ${t.note ? `<p class="study-note">${esc(t.note)}</p>` : ""}
    <div class="data-wrap"><table class="data-table${t.wrap ? " wrap-cells" : ""}"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>
  </div>`;
}

function renderCodePanel(code, title, idx) {
  const lineCount = code.split("\n").length;
  return `<div class="code-panel">
    <div class="code-head">
      <span class="mono">${esc(title || "script.py")} <em class="code-lines">(${lineCount} lines)</em></span>
      <button type="button" class="copy-btn mono" data-cidx="${idx}">Copy Code</button>
    </div>
    <pre class="py-code mono"><code>${highlightPy(code)}</code></pre>
  </div>`;
}

const inCategory = (p, cat) => cat === "all" || p.category === cat || p.alsoIn?.includes(cat);

function renderFilters(active = "all") {
  filters.innerHTML = Object.entries(CATEGORIES)
    .filter(([k]) => PROJECTS.some(p => inCategory(p, k)))
    .map(([k, v]) => `<button class="chip ${k === active ? "on" : ""}" data-cat="${k}">${v.icon} ${v.label}</button>`)
    .join("");
}

function renderComparison({ title, metrics }) {
  return `<div class="comparison">
    <strong class="mono">${esc(title)}</strong>
    ${metrics.map(({ label, percent }) => `<div class="comparison-row">
      <span>${esc(label)}</span><b class="mono">${esc(percent)}%</b>
      <div class="comparison-track"><span style="width:${Math.min(100,Math.max(0,Number(percent)))}%"></span></div>
    </div>`).join("")}
  </div>`;
}

function renderGrid(cat = "all") {
  const list = PROJECTS.map((p, i) => ({ ...p, i })).filter(p => inCategory(p, cat));
  grid.innerHTML = list.map(p => {
    const c = CATEGORIES[p.category] || CATEGORIES.all;
    const cover = p.comparison ? renderComparison(p.comparison) : p.image
      ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" />`
      : `<span class="cover-ico">${c.icon}</span>`;
    const flags = [
      p.embed ? `<span class="course mono live-tag">\u25cf INTERACTIVE</span>` : "",
      (p.video || p.youtube) ? `<span class="course mono">\u25b6 VIDEO${p.demo ? " / PLAY" : p.category === "gaming" && p.link ? " / GAME LINK" : ""}</span>` : "",
      p.flag ? `<span class="course mono">${esc(p.flag)}</span>` : ((!p.demo && p.sections?.length) ? `<span class="course mono">&lt;/&gt; CODE &amp; TABLES</span>` : ""),
      p.course ? `<span class="course mono">${esc(p.course)}</span>` : ""
    ].join("");
    return `
      <article class="card" data-i="${p.i}" tabindex="0" role="button" aria-haspopup="dialog" aria-label="${esc(c.label)} — ${esc(p.title)}">
        <div class="cover cat-${p.category}">${cover}${flags ? `<div class="card-flags">${flags}</div>` : ""}</div>
        <div class="card-body">
          <span class="badge">${c.label}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary || p.desc)}</p>
          <div class="tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
        </div>
      </article>`;
  }).join("");
}

function openModal(p) {
  const c = CATEGORIES[p.category] || CATEGORIES.all;
  const inlineLink = (p.category === "gaming" || p.demo) && p.link;
  const projectLink = p.link ? `<a class="${inlineLink ? "game-link" : "btn ghost"}" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.linkText || "View Project \u2197")}</a>` : "";
  const gallery = p.gallery || [];
  const sections = p.sections || [];
  const tabs = [];
  if (p.embed) tabs.push({ id: "dash", label: "\u25cf Interactive Dashboard" });
  if (p.youtube || p.video) tabs.push({ id: "video", label: "\u25b6 Video Demo" });
  sections.forEach((sec, idx) => tabs.push({ id: `sec-${idx}`, label: sec.label }));
  if (gallery.length) tabs.push({ id: "shots", label: "\u25a3 Screenshots" });

  modalBody.innerHTML = `
    ${tabs.length > 1 ? `<div class="tabs${p.demo ? " demo-tabs" : ""}">
      ${tabs.map((t, k) => `<button class="tab ${k === 0 ? "on" : ""}" data-tab="${t.id}">${esc(t.label)}</button>`).join("")}
      ${p.demo && p.link ? `<a class="tab demo-link" href="${esc(p.link)}" target="_blank" rel="noopener">Explore in 3D \u2197</a>` : ""}
    </div>` : ""}
    <div id="stage"></div>
    <div class="modal-meta"><span class="badge">${c.label}</span>${p.course ? `<span class="course mono">${esc(p.course)}</span>` : ""}</div>
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.desc)}${inlineLink ? " " + projectLink : ""}</p>
    ${p.highlights ? `<ul class="highlights">${p.highlights.map(h => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
    <div class="tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
    ${p.embed ? `<a class="btn primary" href="${esc(p.embed)}" target="_blank" rel="noopener">\u26f6 Open Dashboard Full Screen</a>` : ""}
    ${inlineLink ? "" : projectLink}`;

  const stage = document.getElementById("stage");
  const show = id => {
    if (id === "dash") {
      stage.innerHTML = `<div class="embed dash"><iframe src="${esc(p.embed)}" allowfullscreen frameborder="0" title="${esc(p.title)}"></iframe></div>`;
    } else if (id === "video") {
      if (p.youtube && location.protocol === "file:") {
        const watch = p.youtube.replace("/embed/", "/watch?v=");
        stage.innerHTML = `<a class="embed placeholder cat-${p.category}" href="${esc(watch)}" target="_blank" rel="noopener">\u25b6 Watch on YouTube \u2197</a>`;
        return;
      }
      stage.innerHTML = p.youtube
        ? `<div class="embed${p.vertical ? " vertical" : ""}"><iframe src="${esc(p.youtube)}" allowfullscreen frameborder="0" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" title="${esc(p.title)}"></iframe></div>`
        : `<video class="modal-img" src="${esc(p.video)}" controls controlslist="nodownload" oncontextmenu="return false" playsinline preload="metadata"></video>`;
    } else if (id.startsWith("sec-")) {
      const sec = sections[Number(id.slice(4))];
      if (!sec) return;
      const codeList = [];
      const parts = [];
      if (sec.note) parts.push(`<p class="study-note">${esc(sec.note)}</p>`);
      (sec.visuals || []).forEach(v => parts.push(renderVisualBlock(v)));
      (sec.tables || []).forEach(t => {
        parts.push(renderTable(t));
        if (t.code) {
          codeList.push(t.code);
          parts.push(renderCodePanel(t.code, t.codeTitle, codeList.length - 1));
        }
      });
      (sec.codes || []).forEach(cItem => {
        if (cItem.note) parts.push(`<p class="study-note">${esc(cItem.note)}</p>`);
        if (cItem.code) {
          codeList.push(cItem.code);
          parts.push(renderCodePanel(cItem.code, cItem.codeTitle, codeList.length - 1));
        }
      });
      if (sec.code) {
        codeList.push(sec.code);
        parts.push(renderCodePanel(sec.code, sec.codeTitle, codeList.length - 1));
      }
      stage.innerHTML = parts.join("");

      stage.querySelectorAll(".chart-card img").forEach(img => {
        img.addEventListener("click", () => openLightbox(img.src, img.alt));
      });

      stage.querySelectorAll(".copy-btn").forEach(copyBtn => {
        copyBtn.addEventListener("click", () => {
          const codeStr = codeList[Number(copyBtn.dataset.cidx)];
          if (!codeStr) return;
          const done = () => {
            copyBtn.textContent = "Copied \u2713";
            setTimeout(() => { copyBtn.textContent = "Copy Code"; }, 1800);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(codeStr).then(done).catch(() => {});
          } else {
            const ta = document.createElement("textarea");
            ta.value = codeStr;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand("copy"); done(); } catch (_) {}
            document.body.removeChild(ta);
          }
        });
      });
    } else if (id === "shots") {
      const g0 = gallery[0];
      stage.innerHTML = `
        <figure class="viewer"><img class="modal-img" id="viewerImg" src="${esc(g0.src)}" alt="${esc(g0.caption || "")}" /><figcaption id="viewerCap" class="mono">${esc(g0.caption || "")}</figcaption></figure>
        ${gallery.length > 1 ? `<div class="thumbs">${gallery.map((g, k) => `
          <button class="thumb ${k === 0 ? "on" : ""}" data-src="${esc(g.src)}" data-cap="${esc(g.caption || "")}">
            <img src="${esc(g.src)}" alt="${esc(g.caption || "")}" loading="lazy" /><span>${esc(g.caption || "")}</span>
          </button>`).join("")}</div>` : ""}`;
      stage.querySelectorAll(".thumb").forEach(t => t.addEventListener("click", () => {
        document.getElementById("viewerImg").src = t.dataset.src;
        document.getElementById("viewerCap").textContent = t.dataset.cap;
        stage.querySelectorAll(".thumb").forEach(x => x.classList.toggle("on", x === t));
      }));
    } else if (p.category === "powerbi") {
      stage.innerHTML = `<div class="embed placeholder cat-${p.category}"><span>${c.icon}</span><small>Interactive dashboard coming soon</small></div>`;
    } else {
      stage.innerHTML = "";
    }
  };
  show(tabs[0] ? tabs[0].id : "none");
  modalBody.querySelectorAll("button.tab").forEach(b => b.addEventListener("click", () => {
    modalBody.querySelectorAll("button.tab").forEach(x => x.classList.toggle("on", x === b));
    show(b.dataset.tab);
  }));

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modal.querySelector(".modal-box").scrollTop = 0;
}

function openLightbox(src, cap) {
  let lb = document.getElementById("lightbox");
  if (!lb) {
    lb = document.createElement("div");
    lb.id = "lightbox";
    lb.innerHTML = `<button type="button" class="lb-close" aria-label="Close">\u00d7</button><figure><img id="lbImg" /><figcaption id="lbCap" class="mono"></figcaption></figure>`;
    document.body.appendChild(lb);
    lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb-close")) closeLightbox(); });
  }
  document.getElementById("lbImg").src = src;
  document.getElementById("lbImg").alt = cap || "";
  document.getElementById("lbCap").textContent = cap || "";
  lb.classList.add("open");
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  if (lb) lb.classList.remove("open");
}

function closeModal() {
  closeLightbox();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  modalBody.innerHTML = "";
}

filters.addEventListener("click", e => {
  const b = e.target.closest(".chip");
  if (!b) return;
  renderFilters(b.dataset.cat);
  renderGrid(b.dataset.cat);
});
grid.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (card) openModal(PROJECTS[card.dataset.i]);
});
grid.addEventListener("keydown", e => {
  const card = e.target.closest(".card");
  if (card && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    openModal(PROJECTS[card.dataset.i]);
  }
});
document.getElementById("closeModal").onclick = closeModal;
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    const lb = document.getElementById("lightbox");
    if (lb && lb.classList.contains("open")) closeLightbox();
    else closeModal();
  }
});

// A single-column gallery can be taller than ten screens. Reveal it on entry.
const io = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    target.classList.add("show");
    io.unobserve(target);
  }
}, { rootMargin: "0px 0px -32px" });
document.querySelectorAll(".section").forEach(s => io.observe(s));

renderFilters();
renderGrid();
