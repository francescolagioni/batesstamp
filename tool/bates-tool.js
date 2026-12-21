// Free web Bates stamp for Bates Stamp (the Mac app).
// Runs only in this browser: the file is read and rewritten by a local copy of
// pdf-lib (tool/pdflib). Nothing is sent anywhere.
(function () {
  "use strict";
  const { PDFDocument, StandardFonts, rgb, degrees } = window.PDFLib;

  const PAGE_LIMIT = 10;
  const SIZE_LIMIT = 20 * 1024 * 1024;
  const DIGITS = 6;
  const MAX_NUMBER = 999999; // six digits: the last number must fit
  // Same place as the app's default: bottom right, 36 pt from the right edge,
  // 24 pt from the bottom, Helvetica 10 pt, black, on the page as it is seen.
  const FONT_SIZE = 10, RIGHT = 36 + 3, BOTTOM = 24 + 3;

  const T = {
    en: {
      choose: "Choose PDF", drop: "or drop it here", reading: "Reading…",
      notPdf: "This is not a PDF.", empty: "This file is empty.", big: "Over 20 MB: too large for the browser tool.",
      locked: "This PDF is encrypted (a password or permissions). It can't be stamped here.",
      broken: "This PDF could not be read.", noPages: "This PDF has no pages.",
      pages: (n) => n === 1 ? "1 page" : n + " pages",
      tooLong: (n) => "This PDF has " + n + " pages; the browser tool stamps up to " + PAGE_LIMIT + ".",
      getApp: "For longer documents, get the app.",
      badPrefix: "Use letters, digits, spaces and simple punctuation in the prefix.",
      badStart: "The start number is a whole number.", tooHigh: "Six digits stop at 999999. For higher numbers, get the app.",
      page: (i) => "Page " + i, download: "Download stamped PDF", working: "Stamping…",
      done: (name) => "Saved as " + name + ".", failed: "This PDF could not be stamped."
    },
    it: {
      choose: "Scegli PDF", drop: "oppure trascinalo qui", reading: "Lettura…",
      notPdf: "Questo file non è un PDF.", empty: "Il file è vuoto.", big: "Oltre 20 MB: troppo grande per lo strumento nel browser.",
      locked: "Il PDF è cifrato (password o permessi): qui non si può numerare.",
      broken: "Impossibile leggere questo PDF.", noPages: "Il PDF non ha pagine.",
      pages: (n) => n === 1 ? "1 pagina" : n + " pagine",
      tooLong: (n) => "Il PDF ha " + n + " pagine; lo strumento nel browser ne numera al massimo " + PAGE_LIMIT + ".",
      getApp: "Per documenti più lunghi, scarica l'app.",
      badPrefix: "Nel prefisso usa lettere, cifre, spazi e punteggiatura semplice.",
      badStart: "Il numero iniziale è un numero intero.", tooHigh: "Sei cifre arrivano a 999999. Per numeri più alti, scarica l'app.",
      page: (i) => "Pagina " + i, download: "Scarica il PDF numerato", working: "Numerazione…",
      done: (name) => "Salvato come " + name + ".", failed: "Impossibile numerare questo PDF."
    },
    de: {
      choose: "PDF wählen", drop: "oder hierher ziehen", reading: "Wird gelesen…",
      notPdf: "Das ist keine PDF-Datei.", empty: "Die Datei ist leer.", big: "Über 20 MB: zu groß für das Browser-Werkzeug.",
      locked: "Diese PDF ist verschlüsselt (Passwort oder Berechtigungen) und lässt sich hier nicht stempeln.",
      broken: "Diese PDF konnte nicht gelesen werden.", noPages: "Diese PDF hat keine Seiten.",
      pages: (n) => n === 1 ? "1 Seite" : n + " Seiten",
      tooLong: (n) => "Diese PDF hat " + n + " Seiten; das Browser-Werkzeug stempelt bis zu " + PAGE_LIMIT + ".",
      getApp: "Für längere Dokumente gibt es die App.",
      badPrefix: "Im Präfix nur Buchstaben, Ziffern, Leerzeichen und einfache Satzzeichen verwenden.",
      badStart: "Die Startnummer ist eine ganze Zahl.", tooHigh: "Sechs Ziffern reichen bis 999999. Für höhere Nummern gibt es die App.",
      page: (i) => "Seite " + i, download: "Gestempelte PDF laden", working: "Wird gestempelt…",
      done: (name) => "Gespeichert als " + name + ".", failed: "Diese PDF konnte nicht gestempelt werden."
    },
    fr: {
      choose: "Choisir un PDF", drop: "ou déposez-le ici", reading: "Lecture…",
      notPdf: "Ce fichier n'est pas un PDF.", empty: "Ce fichier est vide.", big: "Plus de 20 Mo : trop lourd pour l'outil du navigateur.",
      locked: "Ce PDF est chiffré (mot de passe ou autorisations) : il ne peut pas être numéroté ici.",
      broken: "Impossible de lire ce PDF.", noPages: "Ce PDF n'a aucune page.",
      pages: (n) => n === 1 ? "1 page" : n + " pages",
      tooLong: (n) => "Ce PDF a " + n + " pages ; l'outil du navigateur en numérote " + PAGE_LIMIT + " au maximum.",
      getApp: "Pour les documents plus longs, téléchargez l'app.",
      badPrefix: "Dans le préfixe, utilisez des lettres, des chiffres, des espaces et une ponctuation simple.",
      badStart: "Le numéro de départ est un nombre entier.", tooHigh: "Six chiffres s'arrêtent à 999999. Pour des numéros plus élevés, téléchargez l'app.",
      page: (i) => "Page " + i, download: "Télécharger le PDF numéroté", working: "Numérotation…",
      done: (name) => "Enregistré sous " + name + ".", failed: "Impossible de numéroter ce PDF."
    },
    es: {
      choose: "Elegir PDF", drop: "o suéltalo aquí", reading: "Leyendo…",
      notPdf: "Este archivo no es un PDF.", empty: "El archivo está vacío.", big: "Más de 20 MB: demasiado grande para la herramienta del navegador.",
      locked: "Este PDF está cifrado (contraseña o permisos): aquí no se puede numerar.",
      broken: "No se ha podido leer este PDF.", noPages: "Este PDF no tiene páginas.",
      pages: (n) => n === 1 ? "1 página" : n + " páginas",
      tooLong: (n) => "Este PDF tiene " + n + " páginas; la herramienta del navegador numera hasta " + PAGE_LIMIT + ".",
      getApp: "Para documentos más largos, descarga la app.",
      badPrefix: "En el prefijo usa letras, cifras, espacios y puntuación sencilla.",
      badStart: "El número inicial es un número entero.", tooHigh: "Seis cifras llegan hasta 999999. Para números más altos, descarga la app.",
      page: (i) => "Página " + i, download: "Descargar el PDF numerado", working: "Numerando…",
      done: (name) => "Guardado como " + name + ".", failed: "No se ha podido numerar este PDF."
    }
  };

  const root = document.getElementById("bates");
  if (!root) return;
  const L = T[(document.documentElement.lang || "en").slice(0, 2)] || T.en;
  const STORE = root.dataset.store;
  const slot = root.querySelector(".slot");
  const input = slot.querySelector("input[type=file]");
  const fileLine = slot.querySelector(".slot-file");
  const prefixEl = root.querySelector("#bt-prefix");
  const startEl = root.querySelector("#bt-start");
  const fieldMsg = root.querySelector(".bt-msg");
  const out = root.querySelector(".bt-out");
  const live = root.querySelector(".bt-live");

  let cur = null; // {file, bytes, pages:[{w,h}]}
  let gen = 0;
  let busy = false; // stamping: fields and file input are locked so the file matches the numbers shown

  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  // Printable ASCII only: Helvetica in pdf-lib is WinAnsi, and plain ASCII is what a Bates prefix is.
  function readPrefix() { const v = prefixEl.value; return /^[\x20-\x7E]{0,20}$/.test(v) ? v : null; }
  function readStart() { const v = startEl.value.trim(); return /^\d{1,9}$/.test(v) ? parseInt(v, 10) : null; }
  function label(prefix, n) { const s = String(n); return prefix + (s.length < DIGITS ? "0".repeat(DIGITS - s.length) + s : s); }

  function setSlot(msg, bad) {
    fileLine.textContent = msg;
    slot.classList.toggle("bad", !!bad);
    slot.classList.toggle("full", !!cur && !bad);
  }

  function outName(name) { return name.replace(/\.pdf$/i, "") + "-bates.pdf"; }

  // Size of the page as it is seen: CropBox, turned by /Rotate.
  function seen(page) {
    const box = page.getCropBox();
    const r = ((page.getRotation().angle % 360) + 360) % 360;
    const quarter = r === 90 || r === 270;
    return { box, r, w: quarter ? box.height : box.width, h: quarter ? box.width : box.height };
  }

  // A point on the page as seen, mapped back into page space (same mapping as the app).
  function toPage(u, v, s) {
    const b = s.box; let x, y;
    switch (s.r) {
      case 90: x = b.width - v; y = u; break;
      case 180: x = b.width - u; y = b.height - v; break;
      case 270: x = v; y = b.height - u; break;
      default: x = u; y = v;
    }
    return { x: b.x + x, y: b.y + y };
  }

  async function load(file) {
    const tok = ++gen;
    cur = null; out.replaceChildren(); live.textContent = "";
    if (!file) return;
    if (file.size === 0) return setSlot(file.name + ": " + L.empty, true);
    if (file.size > SIZE_LIMIT) return setSlot(file.name + ": " + L.big, true);
    setSlot(L.reading);
    let bytes;
    try { bytes = new Uint8Array(await file.arrayBuffer()); } catch (e) { if (tok === gen) setSlot(file.name + ": " + L.broken, true); return; }
    if (tok !== gen) return;
    const head = new TextDecoder("latin1").decode(bytes.subarray(0, 1024));
    if (head.indexOf("%PDF-") < 0) return setSlot(file.name + ": " + L.notPdf, true);
    let doc;
    try {
      doc = await PDFDocument.load(bytes, { updateMetadata: false });
    } catch (e) {
      if (tok !== gen) return;
      const encrypted = e && /encrypt/i.test(String(e.message || e));
      return setSlot(file.name + ": " + (encrypted ? L.locked : L.broken), true);
    }
    if (tok !== gen) return;
    let n = 0, pages = [];
    try { n = doc.getPageCount(); if (n <= PAGE_LIMIT) pages = doc.getPages().map(seen); }
    catch (e) { return setSlot(file.name + ": " + L.broken, true); }
    if (n === 0) return setSlot(file.name + ": " + L.noPages, true);
    if (pages.some(p => !(p.w > 0 && p.h > 0))) return setSlot(file.name + ": " + L.broken, true);
    if (n > PAGE_LIMIT) {
      setSlot(file.name + " · " + L.pages(n), true);
      const p = el("p", "bt-limit", L.tooLong(n) + " ");
      const a = el("a", null, L.getApp); a.href = STORE; p.append(a);
      out.append(p);
      live.textContent = L.tooLong(n) + " " + L.getApp;
      return;
    }
    cur = { file, bytes, pages };
    setSlot(file.name + " · " + L.pages(n));
    render();
  }

  function render() {
    out.replaceChildren();
    const prefix = readPrefix(), start = readStart();
    const high = start !== null && start + (cur ? cur.pages.length : 1) - 1 > MAX_NUMBER;
    const msg = prefix === null ? L.badPrefix : start === null ? L.badStart : high ? L.tooHigh : "";
    fieldMsg.textContent = msg;
    prefixEl.setAttribute("aria-invalid", prefix === null ? "true" : "false");
    startEl.setAttribute("aria-invalid", start === null || high ? "true" : "false");
    if (!cur) return;
    if (msg) return;
    const n = cur.pages.length;
    const first = label(prefix, start), last = label(prefix, start + n - 1);
    const range = el("p", "bt-range");
    range.append(el("span", null, first));
    if (n > 1) { range.append(el("span", "bt-arrow", " → ")); range.append(el("span", null, last)); }
    out.append(range);

    const strip = el("ol", "bt-pages");
    cur.pages.forEach((s, i) => {
      const li = el("li", "pg");
      const sheet = el("div", "pg-sheet");
      sheet.style.aspectRatio = s.w + " / " + s.h;
      const num = el("span", "pg-num", label(prefix, start + i));
      num.style.right = (RIGHT / s.w * 100).toFixed(2) + "%";
      num.style.bottom = (BOTTOM / s.h * 100).toFixed(2) + "%";
      sheet.append(num);
      li.append(sheet, el("span", "pg-cap", L.page(i + 1)));
      strip.append(li);
    });
    out.append(strip);

    const row = el("p", "bt-go");
    const btn = el("button", "button", L.download); btn.type = "button";
    btn.addEventListener("click", () => stamp(btn));
    row.append(btn);
    out.append(row);
    out.append(el("p", "bt-saved"));
  }

  async function stamp(btn) {
    const prefix = readPrefix(), start = readStart();
    if (busy || !cur || prefix === null || start === null) return;
    if (start + cur.pages.length - 1 > MAX_NUMBER) return;
    const job = cur, tok = gen;
    const saved = out.querySelector(".bt-saved");
    lock(true);
    btn.disabled = true; btn.textContent = L.working;
    try {
      const doc = await PDFDocument.load(job.bytes, { updateMetadata: false });
      const font = await doc.embedFont(StandardFonts.Helvetica);
      doc.getPages().forEach((page, i) => {
        const s = seen(page);
        const text = label(prefix, start + i);
        const tw = font.widthOfTextAtSize(text, FONT_SIZE);
        const at = toPage(s.w - RIGHT - tw, BOTTOM, s);
        page.drawText(text, { x: at.x, y: at.y, size: FONT_SIZE, font, color: rgb(0, 0, 0), rotate: degrees(s.r) });
      });
      const bytes = await doc.save();
      if (tok !== gen) return;
      const name = outName(job.file.name);
      const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      const a = el("a"); a.href = url; a.download = name; a.hidden = true;
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      saved.textContent = L.done(name); live.textContent = L.done(name);
    } catch (e) {
      if (tok !== gen) return;
      saved.textContent = L.failed; live.textContent = L.failed;
    } finally {
      lock(false);
      btn.disabled = false; btn.textContent = L.download;
    }
  }

  function lock(on) {
    busy = on;
    prefixEl.disabled = on; startEl.disabled = on; input.disabled = on;
    slot.classList.toggle("busy", on);
    slot.setAttribute("aria-disabled", on ? "true" : "false");
  }

  slot.querySelector(".slot-btn").textContent = L.choose;
  slot.querySelector(".slot-hint").textContent = L.drop;
  input.addEventListener("change", () => { if (!busy) load(input.files[0]); input.value = ""; });
  slot.addEventListener("dragover", (e) => { e.preventDefault(); if (!busy) slot.classList.add("over"); });
  slot.addEventListener("dragleave", () => slot.classList.remove("over"));
  slot.addEventListener("drop", (e) => {
    e.preventDefault(); slot.classList.remove("over");
    if (busy) return;
    const f = e.dataTransfer && e.dataTransfer.files[0];
    if (f) load(f);
  });
  prefixEl.addEventListener("input", render);
  startEl.addEventListener("input", render);
  // keep the browser from opening a PDF dropped just outside the box
  window.addEventListener("dragover", (e) => e.preventDefault());
  window.addEventListener("drop", (e) => e.preventDefault());
  root.classList.add("ready");
})();
