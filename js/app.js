/* Deutsch lernen · motor de la aplicación (sin dependencias) */
(function () {
  "use strict";

  // ---------------------------------------------------------------- datos
  const COURSE = window.COURSE || { levels: [], exams: [] };
  const LEVELS = (COURSE.levels || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
  const EXAMS = (COURSE.exams || []).slice().sort((a, b) => String(a.code).localeCompare(String(b.code)) || (a.order || 1) - (b.order || 1));
  const PASS = 0.6;          // pruebas de nivel y simulacros
  const PASS_LESSON = 0.7;   // lecciones

  const SECTIONS = [
    { id: "grammar", icon: "📘", short: "Gramática", de: "Grammatik", long: "Gramática" },
    { id: "reading", icon: "📖", short: "Lectura", de: "Lesen", long: "Comprensión de textos escritos (Reading)" },
    { id: "listening", icon: "🎧", short: "Audición", de: "Hören", long: "Comprensión de textos orales (Listening)" },
    { id: "writing", icon: "✍️", short: "Escritura", de: "Schreiben", long: "Producción y coproducción de textos escritos (Writing)" },
    { id: "speaking", icon: "🗣️", short: "Expresión oral", de: "Sprechen", long: "Producción y coproducción de textos orales (Speaking)" },
    { id: "mediation", icon: "🔁", short: "Mediación", de: "Sprachmittlung", long: "Mediación (escrita y/u oral)" }
  ];
  const SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
  const TYPE_LABEL = {
    mc: "Elige la respuesta correcta", tf: "Richtig oder falsch", fill: "Completa", order: "Ordena la frase",
    match: "Relaciona", translate: "Traduce al alemán", dictation: "Dictado", speak: "Habla", write: "Escribe"
  };

  const LEVEL_BY_ID = {}, LESSON_BY_ID = {};
  const EX_REF = new Map(); // ejercicio -> { lesson, level, i }
  LEVELS.forEach(lv => {
    LEVEL_BY_ID[lv.id] = lv;
    (lv.lessons || []).forEach(l => {
      LESSON_BY_ID[l.id] = { lesson: l, level: lv };
      (l.exercises || []).forEach((ex, i) => EX_REF.set(ex, { lesson: l, level: lv, i }));
    });
  });
  const EXAM_BY_ID = Object.fromEntries(EXAMS.map(e => [e.id, e]));

  // ---------------------------------------------------------------- progreso
  const KEY = "deutsch-lernen-progress-v1";
  const defaults = () => ({ lessons: {}, tests: {}, exams: {}, errors: {}, errorsFixed: 0, settings: { unlocked: {}, rate: 0.9, voice: "" }, last: null });
  function loadStore() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (d && typeof d === "object") {
        const base = defaults();
        const s = Object.assign(base.settings, d.settings || {});
        if (!s.unlocked || typeof s.unlocked !== "object") s.unlocked = {};
        // migración: el antiguo «modo libre» desbloquea todos los niveles
        if (s.freeMode) { LEVELS.forEach(lv => { s.unlocked[lv.id] = true; }); }
        delete s.freeMode;
        return Object.assign(base, d, { settings: s });
      }
    } catch (e) { /* ignorar */ }
    return defaults();
  }
  const store = loadStore();
  Object.values(store.lessons).forEach(r => { if (r) r.passed = (r.best || 0) >= PASS_LESSON; });
  const save = () => localStorage.setItem(KEY, JSON.stringify(store));
  const forcedOpen = lv => !!(lv && store.settings.unlocked[lv.id]);

  function mergeResult(prev, score, threshold) {
    prev = prev || { best: 0, attempts: 0 };
    return Object.assign({}, prev, {
      best: Math.max(prev.best || 0, score), last: score, attempts: (prev.attempts || 0) + 1,
      passed: !!prev.passed || score >= (threshold || PASS), date: new Date().toISOString()
    });
  }
  function recordResult(bucket, id, score) {
    store[bucket][id] = mergeResult(store[bucket][id], score);
    save();
    return store[bucket][id];
  }
  // Lecciones: además del mejor resultado se guarda la nota de cada ejercicio de ese intento (items[i]),
  // para que al superar un error en el «Examen de errores» suba el porcentaje de aciertos de la lección.
  function recordLesson(lesson, score, items) {
    const prev = store.lessons[lesson.id];
    if (prev && score < (prev.best || 0)) ensureItems(lesson.id);
    const rec = mergeResult(prev, score, PASS_LESSON);
    if (!prev || !rec.items || score >= (prev.best || 0)) {
      const arr = (lesson.exercises || []).map(() => 0);
      items.forEach(it => { const r = EX_REF.get(it.ex); if (r) arr[r.i] = it.grade().score; });
      rec.items = arr;
    }
    rec.passed = rec.best >= PASS_LESSON;
    store.lessons[lesson.id] = rec;
    save();
    return rec;
  }

  const lessonPassed = id => !!(store.lessons[id] && store.lessons[id].best >= PASS_LESSON);

  // ---------------------------------------------------------------- banco de errores
  const errKey = (lessonId, i) => lessonId + "#" + i;
  function recordErrors(items, origin) {
    const now = new Date().toISOString();
    items.forEach(it => {
      const r = EX_REF.get(it.ex);
      if (!r || it.grade().score >= 1) return;
      const k = errKey(r.lesson.id, r.i);
      const e = store.errors[k] || { lesson: r.lesson.id, i: r.i, count: 0, first: now };
      e.count++; e.last = now; e.origin = origin;
      store.errors[k] = e;
    });
    save();
  }
  function errorList(section, levelId, lessonId) {
    return Object.keys(store.errors).map(k => {
      const e = store.errors[k], ref = LESSON_BY_ID[e.lesson];
      const ex = ref && (ref.lesson.exercises || [])[e.i];
      return ex ? Object.assign({ key: k, ex, lessonObj: ref.lesson, level: ref.level }, e) : null;
    }).filter(e => e && (!section || section === "all" || e.lessonObj.section === section) && (!levelId || e.level.id === levelId) && (!lessonId || e.lesson === lessonId));
  }
  // Progresos antiguos sin nota por ejercicio: se reconstruye a partir del mejor resultado,
  // marcando como fallados los ejercicios que están en «Mis errores».
  function ensureItems(lessonId) {
    const rec = store.lessons[lessonId], ref = LESSON_BY_ID[lessonId];
    if (!rec || !ref) return null;
    const n = (ref.lesson.exercises || []).length;
    if (rec.items && rec.items.length === n) return rec.items;
    const bad = new Set(errorList("all", "", lessonId).map(e => e.i));
    const rest = n - bad.size;
    const v = rest > 0 ? Math.min(1, ((rec.best || 0) * n) / rest) : 0;
    rec.items = Array.from({ length: n }, (_, i) => bad.has(i) ? 0 : v);
    return rec.items;
  }
  const meanOf = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
  // Porcentaje actual de la lección y el que tendría si corrigiera todos sus errores pendientes.
  function lessonErrInfo(lessonId) {
    const list = errorList("all", "", lessonId), rec = store.lessons[lessonId];
    if (!rec) return { list, cur: null, potential: null };
    const items = (ensureItems(lessonId) || []).slice();
    list.forEach(e => { items[e.i] = 1; });
    return { list, cur: rec.best || 0, potential: Math.max(rec.best || 0, meanOf(items)) };
  }
  // Marca un error como superado y sube la nota del ejercicio en su lección. Devuelve {before, after} si cambió.
  function fixError(key) {
    const e = store.errors[key];
    if (!e) return null;
    const items = ensureItems(e.lesson);
    delete store.errors[key];
    store.errorsFixed = (store.errorsFixed || 0) + 1;
    const rec = store.lessons[e.lesson];
    if (!rec || !items || (items[e.i] || 0) >= 1) return null;
    const before = rec.best || 0;
    items[e.i] = 1;
    rec.best = Math.max(before, meanOf(items));
    rec.passed = rec.best >= PASS_LESSON;
    return rec.best > before ? { before, after: rec.best } : null;
  }
  const sectionLessons = (lv, sec) => (lv.lessons || []).filter(l => l.section === sec);
  function levelCompleted(lv) {
    const t = store.tests[lv.id];
    if (t && t.passed) return true;
    return (lv.lessons || []).length > 0 && lv.lessons.every(l => lessonPassed(l.id));
  }
  // un nivel marcado en «Modo Desbloqueo» cuenta como superado solo para abrir el siguiente; no suma progreso
  const levelCleared = lv => forcedOpen(lv) || levelCompleted(lv);
  function levelUnlocked(lv) {
    if (forcedOpen(lv)) return true;
    const i = LEVELS.indexOf(lv);
    return i <= 0 || levelCleared(LEVELS[i - 1]);
  }
  function lessonUnlocked(lesson, lv) {
    if (forcedOpen(lv)) return true;
    if (!levelUnlocked(lv)) return false;
    const list = sectionLessons(lv, lesson.section);
    const i = list.indexOf(lesson);
    return i <= 0 || lessonPassed(list[i - 1].id);
  }
  function levelProgress(lv, sec) {
    const list = sec ? sectionLessons(lv, sec) : (lv.lessons || []);
    const done = list.filter(l => lessonPassed(l.id)).length;
    return { done, total: list.length, pct: list.length ? done / list.length : 0 };
  }
  function examUnlocked(ex) {
    const lv = LEVEL_BY_ID[ex.requires];
    if (forcedOpen(lv)) return true;
    return lv ? levelCompleted(lv) : true;
  }
  function examStatus(ex) {
    const rec = store.exams[ex.id] || {};
    const mods = ex.modules || [];
    const passed = mods.filter(m => rec[m.id] && rec[m.id].passed).length;
    return { rec, passed, total: mods.length, all: mods.length > 0 && passed === mods.length };
  }

  // ---------------------------------------------------------------- utilidades
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const strip = s => String(s || "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ");
  const nl2br = s => String(s || "").replace(/\n/g, "<br>");
  const pct = x => Math.round((x || 0) * 100) + " %";
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  function frag(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }

  function norm(s) {
    return strip(s).toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }
  function lev(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  const sim = (a, b) => { a = norm(a); b = norm(b); const m = Math.max(a.length, b.length); return m ? 1 - lev(a, b) / m : 1; };
  const bestSim = (input, list) => Math.max(0, ...list.map(x => sim(input, x)));
  const wordCount = s => String(s || "").trim().split(/\s+/).filter(Boolean).length;

  let toastTimer = null;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 3500);
  }

  // Limpieza al cambiar de pantalla (temporizadores, micrófono, voz)
  let cleanups = [];
  const onLeave = fn => cleanups.push(fn);
  function runCleanups() { cleanups.forEach(fn => { try { fn(); } catch (e) { /* */ } }); cleanups = []; TTS.stop(); }

  // ---------------------------------------------------------------- voz (TTS)
  const isNice = v => /natural|online|google/i.test(v.name);
  const TTS = {
    voices: [], token: 0,
    init() {
      if (!("speechSynthesis" in window)) return;
      const load = () => { this.voices = speechSynthesis.getVoices().filter(v => /^de([-_]|$)/i.test(v.lang)); };
      load();
      speechSynthesis.onvoiceschanged = load;
    },
    ordered() {
      const pref = store.settings.voice;
      const list = this.voices.slice().sort((a, b) => (isNice(b) ? 1 : 0) - (isNice(a) ? 1 : 0));
      const p = list.find(v => v.name === pref);
      return p ? [p].concat(list.filter(v => v !== p)) : list;
    },
    stop() { this.token++; if (window.speechSynthesis) speechSynthesis.cancel(); },
    split(text) {
      return strip(text).replace(/\s+/g, " ").split(/(?<=[.!?…])\s+(?=[A-ZÄÖÜ„"0-9])/).map(s => s.trim()).filter(Boolean);
    },
    utter(text, idx, opts) {
      return new Promise(res => {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "de-DE";
        const vs = this.ordered();
        if (vs.length) u.voice = vs[idx % vs.length];
        if (vs.length < idx + 1) u.pitch = [1, 0.8, 1.25, 0.95, 1.15][idx % 5];
        u.rate = (Number(store.settings.rate) || 0.9) * (opts && opts.slow ? 0.72 : 1);
        u.onend = u.onerror = () => res();
        speechSynthesis.speak(u);
      });
    },
    async play(lines, opts) {
      if (!("speechSynthesis" in window)) { toast("Tu navegador no admite síntesis de voz. Prueba con Chrome o Edge."); return; }
      this.stop();
      const tok = this.token;
      await sleep(60);
      const speakers = [];
      for (const line of lines) {
        if (tok !== this.token) return;
        const s = line.s || "";
        let idx = speakers.indexOf(s);
        if (idx < 0) { speakers.push(s); idx = speakers.length - 1; }
        for (const chunk of this.split(line.de)) {
          if (tok !== this.token) return;
          await this.utter(chunk, idx, opts);
        }
        if (lines.length > 1) await sleep(300);
      }
    },
    say(text, opts) { return this.play([{ de: text }], opts); }
  };

  // Registro de audios para los botones de reproducción
  const AUDIO = [];
  const audioId = lines => { AUDIO.push(lines); return AUDIO.length - 1; };
  function playerHTML(lines, label) {
    const id = audioId(lines);
    return `<div class="player"><span class="player-label">${label || "🎧 Audio"}</span>
      <button type="button" class="btn small" data-play="${id}">▶ Escuchar</button>
      <button type="button" class="btn small ghost" data-play="${id}" data-slow="1">🐢 Lento</button>
      <button type="button" class="btn small ghost" data-stop="1" title="Parar">■</button></div>`;
  }
  const sayBtn = (text, label, slow) => `<button type="button" class="say-btn" title="Escuchar" ${slow ? 'data-slow="1" ' : ""}data-say="${esc(strip(text))}">${label || "🔊"}</button>`;

  document.addEventListener("click", e => {
    const p = e.target.closest("[data-play]");
    if (p) { TTS.play(AUDIO[+p.dataset.play] || [], { slow: !!p.dataset.slow }); return; }
    const s = e.target.closest("[data-say]");
    if (s) { TTS.say(s.dataset.say, { slow: !!s.dataset.slow }); return; }
    if (e.target.closest("[data-stop]")) TTS.stop();
  });

  // ---------------------------------------------------------------- reconocimiento de voz
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  // ---------------------------------------------------------------- bloques de teoría
  function linesHTML(lines, withSay) {
    return `<div class="lines">${lines.map(l => `<div class="line">${l.s ? `<b class="spk">${esc(l.s)}:</b> ` : ""}<span class="de">${l.de}</span>${withSay ? " " + sayBtn(l.de) : ""}${l.es ? `<div class="es">${l.es}</div>` : ""}</div>`).join("")}</div>`;
  }
  function renderBlock(b) {
    const title = b.title ? `<h3>${b.title}</h3>` : "";
    switch (b.type) {
      case "text": return `<section class="blk text">${title}<div>${b.html}</div></section>`;
      case "table": return `<section class="blk">${title}<div class="table-wrap"><table><thead><tr>${b.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${b.note ? `<p class="note">${b.note}</p>` : ""}</section>`;
      case "examples": return `<section class="blk examples">${title || "<h3>Ejemplos</h3>"}<ul>${b.items.map(it => `<li>${sayBtn(it.de)}<div><div class="de">${it.de}</div><div class="es">${it.es}</div>${it.note ? `<div class="note">💡 ${it.note}</div>` : ""}</div></li>`).join("")}</ul></section>`;
      case "tip": return `<aside class="blk callout tip"><h4>💡 ${b.title || "Truco / Recuerda"}</h4><div>${b.html}</div></aside>`;
      case "warning": return `<aside class="blk callout warn"><h4>⚠️ ${b.title || "Error típico"}</h4><div>${b.html}</div></aside>`;
      case "reading": return `<section class="blk reading">${title}<div class="de-text">${nl2br(b.de)}</div><div class="row">${sayBtn(b.de, "🔊 Escuchar el texto")}</div>${b.es ? `<details><summary>Ver traducción</summary><div class="es-text">${nl2br(b.es)}</div></details>` : ""}</section>`;
      case "dialogue": return `<section class="blk dialogue">${title}${playerHTML(b.lines, "💬 Diálogo")}${linesHTML(b.lines, true)}</section>`;
      case "audio": {
        const lines = b.lines || [{ de: b.text }];
        return `<section class="blk audio">${title}${playerHTML(lines)}<details><summary>Mostrar transcripción</summary>${linesHTML(lines, false)}</details>${b.es ? `<details><summary>Ver traducción</summary><div class="es-text">${nl2br(b.es)}</div></details>` : ""}</section>`;
      }
      default: return "";
    }
  }

  // ---------------------------------------------------------------- ejercicios
  const UMLAUTS = ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"];
  const keyboardHTML = () => `<div class="umlauts">${UMLAUTS.map(c => `<button type="button" class="key" data-key="${c}">${c}</button>`).join("")}</div>`;
  function wireKeyboard(el) {
    let last = null;
    $$("input[type=text], textarea", el).forEach(i => i.addEventListener("focus", () => { last = i; }));
    $$("[data-key]", el).forEach(k => {
      k.addEventListener("mousedown", e => e.preventDefault());
      k.addEventListener("click", () => {
        const t = last || $("input[type=text], textarea", el);
        if (!t || t.disabled) return;
        const s = t.selectionStart == null ? t.value.length : t.selectionStart;
        const e2 = t.selectionEnd == null ? t.value.length : t.selectionEnd;
        t.value = t.value.slice(0, s) + k.dataset.key + t.value.slice(e2);
        t.focus(); t.selectionStart = t.selectionEnd = s + 1;
        t.dispatchEvent(new Event("input"));
      });
    });
  }
  const checklistHit = (text, item) => { const n = " " + norm(text) + " "; return item.keywords.some(k => n.includes(norm(k))); };

  function makeExercise(ex, num, mopts) {
    mopts = mopts || {};
    const el = document.createElement("div");
    el.className = "ex ex-" + ex.type;
    const lines = ex.lines || (ex.audio ? [{ de: ex.audio }] : null);
    let head = `<div class="ex-kicker">${num ? `<span class="ex-n">${num}</span>` : ""}${TYPE_LABEL[ex.type] || ""}</div>`;
    if (ex.source) head += `<div class="source"><div class="tag">🇪🇸 Texto en español</div>${nl2br(ex.source)}</div>`;
    if (ex.text) head += `<div class="de-text">${nl2br(ex.text)}</div>`;
    if (lines) head += playerHTML(lines);
    const q = ex.q || ex.prompt || "";

    const impl = IMPL[ex.type] ? IMPL[ex.type](ex, mopts) : IMPL._unknown(ex);
    el.innerHTML = head + (impl.noQ ? "" : `<div class="q">${q}</div>`) + impl.html + `<div class="ex-feedback" hidden></div>`;
    if (impl.init) impl.init(el);
    if (impl.keyboard) wireKeyboard(el);

    let result = null;
    return {
      el, ex,
      answered: () => impl.answered(),
      grade() { if (!result) result = impl.grade(); return result; },
      reveal() {
        const r = this.grade();
        if (el.classList.contains("revealed")) return r;
        el.classList.add("revealed", r.score >= 1 ? "ok" : r.score > 0 ? "partial" : "bad");
        $$("input, textarea, select, .opt, .chip, .key, .rec-btn", el).forEach(x => { x.disabled = true; });
        if (impl.reveal) impl.reveal(el, r);
        const fb = $(".ex-feedback", el);
        const status = r.score >= 1 ? "✔ ¡Correcto!" : r.score > 0 ? `◐ Parcialmente correcto (${pct(r.score)})` : "✖ Incorrecto";
        let html = `<div class="status">${status}</div>`;
        if (r.solution) html += `<div class="solution">${r.solution}</div>`;
        if (lines && ex.type !== "dictation") html += `<details><summary>Transcripción del audio</summary>${linesHTML(lines, true)}</details>`;
        if (ex.explain) html += `<div class="explain">📌 ${ex.explain}</div>`;
        fb.innerHTML = html; fb.hidden = false;
        return r;
      }
    };
  }

  const IMPL = {
    _unknown: ex => ({ html: `<p>Tipo de ejercicio no soportado: ${esc(ex.type)}</p>`, answered: () => true, grade: () => ({ score: 0 }) }),

    mc(ex, mopts) {
      let sel = null;
      const order = mopts && mopts.shuffle ? shuffle(ex.options.map((_, i) => i)) : ex.options.map((_, i) => i);
      return {
        html: `<div class="opts">${order.map(i => `<button type="button" class="opt" data-i="${i}">${ex.options[i]}</button>`).join("")}</div>`,
        init(el) { $$(".opt", el).forEach(b => b.addEventListener("click", () => { sel = +b.dataset.i; $$(".opt", el).forEach(x => x.classList.toggle("selected", x === b)); })); },
        answered: () => sel !== null,
        grade: () => ({ score: sel === ex.answer ? 1 : 0, solution: sel === ex.answer ? "" : `Respuesta correcta: <b>${ex.options[ex.answer]}</b>` }),
        reveal(el) { $$(".opt", el).forEach(b => { const i = +b.dataset.i; if (i === ex.answer) b.classList.add("right"); else if (i === sel) b.classList.add("wrong"); }); }
      };
    },

    tf(ex) {
      return IMPL.mc({ options: ["✔ Richtig (verdadero)", "✖ Falsch (falso)"], answer: ex.answer ? 0 : 1 });
    },

    fill(ex) {
      const parts = ex.q.split("___");
      const blanks = ex.blanks || [ex.answers];
      const width = i => Math.max(4, Math.min(24, String((blanks[i] || [""])[0]).length + 2));
      const html = `<div class="q fill-q">${parts.map((p, i) => p + (i < parts.length - 1 ? `<input type="text" class="blank" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:${width(i)}ch">` : "")).join("")}</div>${ex.hint ? `<div class="hint">Pista: ${ex.hint}</div>` : ""}${keyboardHTML()}`;
      let inputs = [];
      return {
        noQ: true, keyboard: true, html,
        init(el) { inputs = $$(".blank", el); },
        answered: () => inputs.some(i => i.value.trim()),
        grade() {
          let ok = 0;
          inputs.forEach((inp, i) => { const good = (blanks[i] || []).some(a => norm(a) === norm(inp.value)); inp.dataset.good = good ? "1" : ""; if (good) ok++; });
          const score = inputs.length ? ok / inputs.length : 0;
          return { score, solution: score < 1 ? "Solución: " + blanks.map(b => `<b>${b[0]}</b>`).join(" · ") : "" };
        },
        reveal() { inputs.forEach(inp => inp.classList.add(inp.dataset.good ? "right" : "wrong")); }
      };
    },

    order(ex) {
      const words = ex.words;
      let order = shuffle(words.map((_, i) => i));
      for (let t = 0; t < 6 && words.length > 2 && order.every((v, i) => v === i); t++) order = shuffle(order);
      let answer = [];
      let root;
      const draw = () => {
        $(".answer-line", root).innerHTML = answer.map(i => `<button type="button" class="chip in" data-i="${i}">${esc(words[i])}</button>`).join("") || `<span class="placeholder">Toca las palabras en el orden correcto…</span>`;
        $(".pool", root).innerHTML = order.filter(i => !answer.includes(i)).map(i => `<button type="button" class="chip" data-i="${i}">${esc(words[i])}</button>`).join("");
        $$(".chip", root).forEach(c => c.addEventListener("click", () => {
          if (root.classList.contains("revealed")) return;
          const i = +c.dataset.i;
          answer = c.classList.contains("in") ? answer.filter(x => x !== i) : answer.concat(i);
          draw();
        }));
      };
      const sentence = () => answer.map(i => words[i]).join(" ");
      return {
        html: `<div class="answer-line"></div><div class="pool"></div>`,
        init(el) { root = el; draw(); },
        answered: () => answer.length > 0,
        grade() {
          const valid = [words.join(" ")].concat(ex.answers || []);
          const good = valid.some(v => norm(v) === norm(sentence()));
          return { score: good ? 1 : 0, solution: good ? "" : `Orden correcto: <b>${words.join(" ")}</b> ${sayBtn(words.join(" "))}` };
        }
      };
    },

    match(ex) {
      const rights = shuffle(ex.pairs.map(p => strip(p[1])));
      let sels = [];
      return {
        html: `<div class="match">${ex.pairs.map((p, i) => `<div class="match-row"><span class="left">${p[0]}</span><select data-i="${i}"><option value="">— elige —</option>${rights.map(r => `<option>${esc(r)}</option>`).join("")}</select></div>`).join("")}</div>`,
        init(el) { sels = $$("select", el); },
        answered: () => sels.some(s => s.value),
        grade() {
          let ok = 0;
          sels.forEach((s, i) => { const good = s.value === strip(ex.pairs[i][1]); s.dataset.good = good ? "1" : ""; if (good) ok++; });
          const score = ok / sels.length;
          return { score, solution: score < 1 ? "Parejas correctas:<br>" + ex.pairs.map(p => `${p[0]} → <b>${p[1]}</b>`).join("<br>") : "" };
        },
        reveal() { sels.forEach(s => s.classList.add(s.dataset.good ? "right" : "wrong")); }
      };
    },

    translate(ex) {
      let ta;
      return {
        keyboard: true,
        html: `<textarea rows="2" class="answer" placeholder="Escribe en alemán…" spellcheck="false"></textarea>${keyboardHTML()}`,
        init(el) { ta = $("textarea", el); },
        answered: () => !!ta.value.trim(),
        grade() {
          const exact = ex.answers.some(a => norm(a) === norm(ta.value));
          const s = bestSim(ta.value, ex.answers);
          const score = exact ? 1 : s >= 0.85 ? 0.5 : 0;
          const alts = ex.answers.length > 1 ? `<div class="alt">También válido: ${ex.answers.slice(1).map(a => `<i>${a}</i>`).join(" · ")}</div>` : "";
          const sol = `Solución: <b>${ex.answers[0]}</b> ${sayBtn(ex.answers[0])}${alts}`;
          return { score, solution: exact ? (alts ? sol : "") : (score ? "Casi: revisa los detalles. " : "") + sol };
        }
      };
    },

    dictation(ex) {
      const answers = ex.answers || [ex.audio];
      let inp;
      return {
        keyboard: true,
        html: `<p class="muted">Escucha (puedes repetir el audio) y escribe exactamente lo que oyes.</p><textarea rows="2" class="answer" spellcheck="false" placeholder="Escribe lo que oyes…"></textarea>${keyboardHTML()}`,
        init(el) { inp = $("textarea", el); },
        answered: () => !!inp.value.trim(),
        grade() {
          const s = bestSim(inp.value, answers);
          const score = s >= 0.95 ? 1 : s >= 0.75 ? 0.5 : 0;
          return { score, solution: `Texto: <b>${answers[0]}</b> <span class="muted">(coincidencia ${pct(s)})</span>` };
        }
      };
    },

    speak(ex) {
      const state = { transcript: "", self: null };
      let rec = null;
      const hasTarget = !!ex.target;
      const html = `
        ${hasTarget ? `<div class="target"><span class="de">${ex.target}</span> ${sayBtn(ex.target, "🔊 Modelo")} ${sayBtn(ex.target, "🐢", true)}</div>` : ""}
        ${ex.checklist ? `<div class="guide"><b>Puntos que debes tratar:</b><ul>${ex.checklist.map(c => `<li>${c.label}</li>`).join("")}</ul></div>` : ""}
        <div class="rec">
          ${SR ? `<button type="button" class="btn rec-btn">🎤 Pulsa y habla</button>` : `<p class="muted">Tu navegador no tiene reconocimiento de voz (usa Chrome o Edge). Habla en voz alta y autoevalúate.</p>`}
          <div class="transcript" hidden></div>
        </div>
        <details class="self" ${SR ? "" : "open"}><summary>¿Sin micrófono? Habla en voz alta y autoevalúate</summary>
          <label><input type="radio" value="1"> Lo he dicho completo y bien</label>
          <label><input type="radio" value="0.5"> Lo he dicho a medias / con dudas</label>
          <label><input type="radio" value="0"> No he sido capaz</label>
        </details>`;
      const stop = () => { if (rec) { try { rec.stop(); } catch (e) { /* */ } } };
      return {
        html,
        init(el) {
          const name = "self" + Math.random().toString(36).slice(2);
          $$("input[type=radio]", el).forEach(r => { r.name = name; r.addEventListener("change", () => { state.self = +r.value; }); });
          onLeave(stop);
          const btn = $(".rec-btn", el), tr = $(".transcript", el);
          if (!btn) return;
          btn.addEventListener("click", () => {
            if (rec) { stop(); return; }
            TTS.stop();
            rec = new SR();
            rec.lang = "de-DE"; rec.interimResults = true; rec.continuous = !hasTarget; rec.maxAlternatives = 1;
            let finalT = "";
            rec.onresult = e => {
              let interim = "";
              for (let i = e.resultIndex; i < e.results.length; i++) {
                if (e.results[i].isFinal) finalT += e.results[i][0].transcript + " "; else interim += e.results[i][0].transcript;
              }
              state.transcript = (finalT + interim).trim();
              tr.hidden = false; tr.innerHTML = `<span class="muted">He entendido:</span> „${esc(state.transcript)}“`;
            };
            rec.onerror = e => {
              const m = { "not-allowed": "Permiso de micrófono denegado.", "no-speech": "No se ha oído nada. Inténtalo de nuevo.", network: "El reconocimiento de voz necesita conexión a Internet." };
              toast(m[e.error] || ("Error del micrófono: " + e.error));
              if (e.error === "not-allowed") $(".self", el).open = true;
            };
            rec.onend = () => { rec = null; btn.classList.remove("live"); btn.textContent = state.transcript ? "🎤 Repetir" : "🎤 Pulsa y habla"; };
            try { rec.start(); btn.classList.add("live"); btn.textContent = "■ Parar (escuchando…)"; } catch (e) { rec = null; toast("No se pudo iniciar el micrófono."); }
          });
        },
        answered: () => !!state.transcript || state.self !== null,
        grade() {
          stop();
          let score = 0, solution = "";
          if (state.transcript) {
            if (hasTarget) {
              const s = bestSim(state.transcript, [ex.target].concat(ex.answers || []));
              score = s >= 0.8 ? 1 : s >= 0.55 ? 0.5 : 0;
              solution = `Has dicho: „${esc(state.transcript)}“ <span class="muted">(coincidencia ${pct(s)})</span><br>Frase objetivo: <b>${ex.target}</b> ${sayBtn(ex.target)}`;
            } else {
              const hits = ex.checklist.map(c => checklistHit(state.transcript, c));
              score = hits.filter(Boolean).length / hits.length;
              solution = `Has dicho: „${esc(state.transcript)}“<ul class="check">${ex.checklist.map((c, i) => `<li class="${hits[i] ? "hit" : "miss"}">${hits[i] ? "✔" : "✖"} ${c.label}</li>`).join("")}</ul>`;
            }
          } else {
            score = state.self || 0;
            solution = "Autoevaluación." + (hasTarget ? ` Frase: <b>${ex.target}</b> ${sayBtn(ex.target)}` : "");
          }
          if (ex.model) solution += `<div class="model"><b>Respuesta modelo:</b> ${sayBtn(ex.model)}<div class="de">${nl2br(ex.model)}</div></div>`;
          return { score, solution };
        }
      };
    },

    write(ex) {
      let ta, cnt;
      const min = ex.minWords || 0;
      return {
        keyboard: true,
        html: `<div class="guide"><b>Tu texto debe incluir:</b><ul>${ex.checklist.map(c => `<li>${c.label}</li>`).join("")}</ul></div>
          <textarea rows="7" class="answer" placeholder="Escribe aquí tu texto…"></textarea>
          <div class="row between">${keyboardHTML()}<span class="count">0 palabras${min ? " / mín. " + min : ""}</span></div>`,
        init(el) {
          ta = $("textarea", el); cnt = $(".count", el);
          ta.addEventListener("input", () => { const n = wordCount(ta.value); cnt.textContent = n + " palabras" + (min ? " / mín. " + min : ""); cnt.classList.toggle("ok", n >= min); });
        },
        answered: () => !!ta.value.trim(),
        grade() {
          const hits = ex.checklist.map(c => checklistHit(ta.value, c));
          const n = wordCount(ta.value);
          let score = hits.filter(Boolean).length / hits.length;
          if (min && n < min * 0.6) score *= 0.5;
          score = Math.round(score * 100) / 100;
          const lenOk = !min || n >= min;
          const solution = `<ul class="check">${ex.checklist.map((c, i) => `<li class="${hits[i] ? "hit" : "miss"}">${hits[i] ? "✔" : "✖"} ${c.label}</li>`).join("")}<li class="${lenOk ? "hit" : "miss"}">${lenOk ? "✔" : "✖"} Extensión: ${n} palabras${min ? " (mínimo " + min + ")" : ""}</li></ul>
            <p class="muted">La corrección automática solo detecta elementos clave. Compara tu texto con el modelo y revisa la gramática.</p>
            <div class="model"><b>Texto modelo:</b> ${sayBtn(ex.model)}<div class="de">${nl2br(ex.model)}</div></div>`;
          return { score, solution };
        }
      };
    }
  };

  // ---------------------------------------------------------------- ejecución paso a paso (lecciones y pruebas)
  function runStepper(root, exercises, opts) {
    const immediate = opts.immediate !== false;
    const items = (opts.shuffle ? shuffle(exercises) : exercises).map((ex, i) => makeExercise(ex, i + 1, { shuffle: !!opts.shuffle }));
    let idx = 0, checked = false;
    root.innerHTML = `<div class="stepper">
      <div class="step-top"><div class="bar"><span></span></div><span class="step-count"></span></div>
      <div class="step-card"></div>
      <div class="step-actions"><button type="button" class="btn ghost skip">Saltar</button><button type="button" class="btn primary go">Comprobar</button></div></div>`;
    const card = $(".step-card", root), go = $(".go", root), skip = $(".skip", root);
    if (!items.length) { opts.onDone({ score: 0, items }); return; }
    const afterCheck = () => { checked = true; skip.hidden = true; go.textContent = idx === items.length - 1 ? "Ver resultado" : "Siguiente →"; };
    function show() {
      checked = false;
      TTS.stop();
      card.innerHTML = ""; card.appendChild(items[idx].el);
      $(".bar span", root).style.width = (idx / items.length * 100) + "%";
      $(".step-count", root).textContent = (idx + 1) + " / " + items.length;
      go.textContent = immediate ? "Comprobar" : (idx === items.length - 1 ? "Terminar" : "Siguiente →");
      skip.hidden = false;
      const f = $("input[type=text], textarea", items[idx].el);
      if (f && window.innerWidth > 700) f.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    function next() { idx++; if (idx >= items.length) finish(); else show(); }
    function finish() {
      TTS.stop();
      const total = items.reduce((s, it) => s + it.grade().score, 0);
      opts.onDone({ score: total / items.length, items });
    }
    go.addEventListener("click", () => {
      const it = items[idx];
      if (!immediate) { if (!it.answered() && !confirm("No has respondido. ¿Pasar a la siguiente?")) return; it.grade(); next(); return; }
      if (checked) { next(); return; }
      if (!it.answered()) { toast("Responde primero (o pulsa «Saltar»)."); return; }
      it.reveal(); afterCheck();
    });
    skip.addEventListener("click", () => {
      const it = items[idx];
      if (immediate) { it.reveal(); afterCheck(); } else { it.grade(); next(); }
    });
    root.addEventListener("keydown", e => {
      if (e.key === "Enter" && !e.shiftKey && e.target.tagName === "INPUT") { e.preventDefault(); go.click(); }
    });
    show();
  }

  function resultHTML(score, title, passText, failText, threshold) {
    const ok = score >= (threshold || PASS);
    return `<div class="result ${ok ? "pass" : "fail"}"><div class="big">${pct(score)}</div><h2>${title}</h2><p>${ok ? passText : failText}</p></div>`;
  }
  function reviewSection(items) {
    const wrong = items.filter(it => it.grade().score < 1);
    if (!wrong.length) return null;
    const box = frag(`<section class="review"><h3>Revisa tus fallos (${wrong.length})</h3><div class="review-list"></div></section>`);
    wrong.forEach(it => { it.reveal(); $(".review-list", box).appendChild(it.el); });
    return box;
  }

  // ---------------------------------------------------------------- vistas
  const app = () => $("#app");
  function setNav(name) { document.body.classList.toggle("is-home", name === "home"); $$("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === name)); }
  const progressBar = p => `<div class="bar"><span style="width:${Math.round(p * 100)}%"></span></div>`;
  const crumbs = list => `<nav class="crumbs">${list.map(([t, h]) => h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join(" › ")}</nav>`;
  const noContent = () => `<div class="empty"><h2>No se ha encontrado contenido</h2><p>Comprueba que la carpeta <code>data/</code> contiene los ficheros del curso.</p></div>`;
  function lockLinks(msg) { $$("[data-locked]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); toast(msg); })); }

  function viewHome() {
    setNav("home");
    if (!LEVELS.length) { app().innerHTML = noContent(); return; }
    const all = LEVELS.flatMap(l => l.lessons || []);
    const done = all.filter(l => lessonPassed(l.id)).length;
    const last = store.last && LESSON_BY_ID[store.last];
    let nextLesson = null;
    outer: for (const lv of LEVELS) {
      if (!levelUnlocked(lv)) break;
      for (const s of SECTIONS) {
        const l = sectionLessons(lv, s.id).find(x => !lessonPassed(x.id) && lessonUnlocked(x, lv));
        if (l) { nextLesson = l; break outer; }
      }
    }
    app().innerHTML = `
      <section class="hero">
        <div>
          <h1>Willkommen! 👋</h1>
          <p>Aprende alemán desde cero hasta el <b>B2</b>: gramática explicada con muchos ejemplos, lecciones con ejercicios autocorregidos en las cinco actividades de lengua y simulacros de los exámenes oficiales (Goethe-Institut, telc y ÖSD).</p>
          <div class="row">
            ${nextLesson ? `<a class="btn primary" href="#/lesson/${nextLesson.id}">▶ ${done ? "Continuar" : "Empezar"}: ${esc(nextLesson.title)}</a>` : ""}
            ${last && last.lesson !== nextLesson ? `<a class="btn ghost light" href="#/lesson/${last.lesson.id}">Última vista: ${esc(last.lesson.title)}</a>` : ""}
          </div>
        </div>
        <div class="hero-stats">
          <div><b>${done}</b><span>de ${all.length} lecciones superadas</span></div>
          ${progressBar(all.length ? done / all.length : 0)}
          <div><b>${EXAMS.filter(e => examStatus(e).all).length}</b><span>de ${EXAMS.length} simulacros aprobados</span></div>
        </div>
      </section>
      <section class="howto">
        <h2>¿Cómo funciona?</h2>
        <ol>
          <li><b>8 subniveles</b> (A1.1 → B2.2). Cada uno tiene lecciones de <b>Gramática</b> (la parte más extensa) y de las 5 actividades de lengua: comprensión escrita, comprensión oral, expresión escrita, expresión oral y mediación.</li>
          <li>Cada lección tiene teoría con ejemplos (pulsa 🔊 para oírlos) y ejercicios. Se supera con un <b>70 %</b> y desbloquea la siguiente de su apartado. Si repites una lección, las preguntas y respuestas salen en orden aleatorio.</li>
          <li>Todos tus fallos se guardan en <a href="#/errors"><b>❗ Mis errores</b></a>, separados por apartado. Haz el <b>examen de errores</b>: cada error que superes desaparece y sube el porcentaje de aciertos de su lección.</li>
          <li>La <b>prueba de nivel</b> de cada subnivel desbloquea el siguiente. Si ya dominas un tema, puedes hacerla directamente para avanzar.</li>
          <li>Al terminar A1, A2, B1 y B2 te esperan varios <b>simulacros de exámenes oficiales</b> (Goethe, telc y ÖSD) como tarea final; se bloquean hasta que superes el nivel requerido.</li>
        </ol>
        <p class="muted">Consejo: aunque el test de Goethe te sitúe en A2, empezar por A1.1 te dará una base gramatical sólida; irás rápido por lo que ya sabes.</p>
      </section>
      <h2>Tu itinerario</h2>
      <div class="levels">
        ${LEVELS.map(lv => {
          const un = levelUnlocked(lv), p = levelProgress(lv), comp = levelCompleted(lv);
          const ex = EXAMS.find(e => e.requires === lv.id);
          return `<a class="level-card ${un ? "" : "locked"} ${comp ? "complete" : ""}" href="${un ? "#/level/" + lv.id : "#/"}" ${un ? "" : 'data-locked="1"'}>
              <div class="level-code cefr-${esc(lv.cefr)}">${esc(lv.code)}</div>
              <div class="level-body"><h3>${esc(lv.title)} ${un ? "" : "🔒"} ${comp ? "✅" : ""}</h3><p>${esc(lv.description)}</p>
              ${progressBar(p.pct)}
              <div class="mini">${SECTIONS.map(s => { const sp = levelProgress(lv, s.id); return sp.total ? `<span title="${s.long}">${s.icon} ${sp.done}/${sp.total}</span>` : ""; }).join("")}</div></div></a>
            ${ex ? examCard(ex) : ""}`;
        }).join("")}
      </div>`;
    lockLinks("Supera la prueba de nivel anterior (o todas sus lecciones) para desbloquearlo.");
  }

  function examCard(ex) {
    const un = examUnlocked(ex), st = examStatus(ex);
    return `<a class="exam-card ${un ? "" : "locked"} ${st.all ? "complete" : ""}" href="${un ? "#/exam/" + ex.id : "#/exams"}" ${un ? "" : 'data-locked="1"'}>
      <div class="exam-icon">🎓</div><div><h3>${esc(ex.title)} ${un ? "" : "🔒"} ${st.all ? "✅" : ""}</h3>
      <p><span class="pill">${esc(ex.provider || "Goethe-Institut")}</span> ${un ? `Módulos aprobados: ${st.passed}/${st.total}` : `Se desbloquea al completar ${esc((LEVEL_BY_ID[ex.requires] || {}).code || ex.requires)}`}</p></div></a>`;
  }

  function levelErrorsPanel(lv) {
    const all = errorList("all", lv.id);
    if (!all.length) return `<section class="blk lv-err none"><b>✅ No tienes errores pendientes en ${esc(lv.code)}.</b> <span class="muted">Los ejercicios que falles en sus lecciones o en su prueba de nivel aparecerán aquí.</span></section>`;
    const byLesson = [];
    (lv.lessons || []).forEach(l => { const inf = lessonErrInfo(l.id); if (inf.list.length) byLesson.push({ l, inf }); });
    return `<section class="blk lv-err">
      <div class="row between lv-err-head"><h3>❗ Tus errores en ${esc(lv.code)} <span class="badge">${all.length}</span></h3>
        <a class="btn primary" href="#/errors/exam/all/${lv.id}">📝 Examen de errores de ${esc(lv.code)}${all.length > 20 ? " (20)" : ""}</a></div>
      <p class="muted">Corrige los errores de una lección sin repetirla entera: cada ejercicio que aciertes sale de la lista y sube su porcentaje de aciertos.</p>
      <div class="lv-err-secs">${SECTIONS.map(s => { const n = errorList(s.id, lv.id).length; return n ? `<a class="pill" href="#/errors/exam/${s.id}/${lv.id}" title="Examen de errores de ${s.short}">${s.icon} ${s.short}: ${n}</a>` : ""; }).join("")}</div>
      <ul class="lv-err-list">${byLesson.map(({ l, inf }) => `<li>
        <div><span class="err-type">${SEC[l.section].icon} ${esc(SEC[l.section].short)}</span> <a href="#/lesson/${l.id}">${esc(l.title)}</a>
        <div class="meta">${inf.list.length} ${inf.list.length === 1 ? "error" : "errores"} · ${inf.cur === null ? "lección aún sin practicar (errores de la prueba de nivel)" : `aciertos: <b>${pct(inf.cur)}</b>${inf.potential > inf.cur ? ` → hasta <b>${pct(inf.potential)}</b> si los corriges${inf.cur < PASS_LESSON && inf.potential >= PASS_LESSON ? " (¡la superarías!)" : ""}` : ""}`}</div></div>
        <a class="btn" href="#/errors/lesson/${l.id}">🛠️ Corregir</a></li>`).join("")}</ul>
    </section>`;
  }

  function viewLevel(id, tab) {
    setNav("");
    const lv = LEVEL_BY_ID[id];
    if (!lv) return notFound();
    if (!levelUnlocked(lv)) { toast("Este nivel aún está bloqueado."); location.hash = "#/"; return; }
    tab = SEC[tab] ? tab : "grammar";
    const test = store.tests[lv.id];
    app().innerHTML = `${crumbs([["Inicio", "#/"], [lv.code]])}
      <header class="page-head"><div class="level-code big cefr-${esc(lv.cefr)}">${esc(lv.code)}</div><div><h1>${esc(lv.title)}</h1><p>${esc(lv.description)}</p>
      ${lv.goals ? `<details><summary>Objetivos del nivel</summary><ul>${lv.goals.map(g => `<li>${g}</li>`).join("")}</ul></details>` : ""}</div></header>
      ${levelErrorsPanel(lv)}
      <div class="tabs">${SECTIONS.map(s => { const p = levelProgress(lv, s.id); return p.total ? `<a class="tab ${s.id === tab ? "active" : ""}" href="#/level/${lv.id}/${s.id}">${s.icon} ${s.short}${s.id === "grammar" ? " ⭐" : ""} <small>${p.done}/${p.total}</small></a>` : ""; }).join("")}</div>
      <h2 class="sec-title">${SEC[tab].icon} ${SEC[tab].long} <small>· ${SEC[tab].de}</small></h2>
      ${tab === "grammar" ? `<p class="muted">La gramática es la base de todo lo demás: lee la teoría con calma, escucha los ejemplos y repite los ejercicios hasta superarlos.</p>` : ""}
      <div class="lessons">${sectionLessons(lv, tab).map((l, i) => {
        const un = lessonUnlocked(l, lv), r = store.lessons[l.id], ne = errorList("all", "", l.id).length;
        return `<a class="lesson-card ${un ? "" : "locked"} ${r && r.passed ? "done" : ""}" href="${un ? "#/lesson/" + l.id : "#/level/" + lv.id + "/" + tab}" ${un ? "" : 'data-locked="1"'}>
          <div class="lesson-n">${r && r.passed ? "✓" : un ? i + 1 : "🔒"}</div>
          <div class="lesson-body"><h3>${esc(l.title)}</h3><p>${l.summary || ""}</p>
          <span class="meta">${(l.exercises || []).length} ejercicios${r ? " · mejor resultado " + pct(r.best) : ""}${ne ? ` · <span class="err-n">❗ ${ne} ${ne === 1 ? "error" : "errores"}</span>` : ""}</span></div></a>`;
      }).join("") || `<p class="muted">No hay lecciones en este apartado.</p>`}</div>
      <section class="test-box">
        <div><h3>📝 Prueba de nivel ${esc(lv.code)}</h3><p>20 preguntas variadas de todo el subnivel. Con un 60 % desbloqueas el siguiente subnivel.${test ? ` Mejor resultado: <b>${pct(test.best)}</b> ${test.passed ? "✅" : ""}` : ""}</p></div>
        <div class="row"><a class="btn primary" href="#/test/${lv.id}">Hacer la prueba</a><a class="btn ghost" href="#/vocab/${lv.id}">🃏 Repasar vocabulario</a></div>
      </section>`;
    lockLinks("Supera la lección anterior de este apartado para desbloquearla.");
  }

  function lessonNav(lesson, lv) {
    const list = sectionLessons(lv, lesson.section);
    const i = list.indexOf(lesson);
    return { prev: list[i - 1], next: list[i + 1] };
  }

  function viewLesson(id) {
    setNav("");
    const ref = LESSON_BY_ID[id];
    if (!ref) return notFound();
    const { lesson, level } = ref;
    if (!lessonUnlocked(lesson, level)) { toast("Lección bloqueada."); location.hash = "#/level/" + level.id + "/" + lesson.section; return; }
    store.last = id; save();
    const r = store.lessons[id];
    const s = SEC[lesson.section];
    const nav = lessonNav(lesson, level);
    const inf = lessonErrInfo(id);
    app().innerHTML = `${crumbs([["Inicio", "#/"], [level.code, "#/level/" + level.id], [s.short, "#/level/" + level.id + "/" + s.id], [lesson.title]])}
      <article class="lesson">
        <header class="lesson-head sec-${s.id}"><span class="pill">${s.icon} ${s.long}</span><h1>${esc(lesson.title)}</h1>${lesson.summary ? `<p>${lesson.summary}</p>` : ""}
          ${r ? `<p class="meta">Mejor resultado: ${pct(r.best)} ${r.passed ? "✅ superada" : ""}</p>` : ""}</header>
        ${inf.list.length ? `<section class="blk lv-err"><div class="row between lv-err-head"><div><h3>❗ Tienes ${inf.list.length} ${inf.list.length === 1 ? "error" : "errores"} en esta lección</h3>
          <p class="muted">${inf.cur !== null && inf.potential > inf.cur ? `Corrígelos y tu porcentaje subirá de <b>${pct(inf.cur)}</b> hasta <b>${pct(inf.potential)}</b>, sin repetir toda la lección.` : "Corrígelos sin repetir toda la lección."}</p></div>
          <a class="btn primary" href="#/errors/lesson/${id}">🛠️ Corregir mis errores</a></div></section>` : ""}
        ${(lesson.theory || []).map(renderBlock).join("")}
        ${lesson.vocab && lesson.vocab.length ? `<section class="blk vocab"><h3>🗂️ Vocabulario</h3><div class="vocab-grid">${lesson.vocab.map(v => `<div class="voc">${sayBtn(v.de)}<span class="de">${v.de}</span><span class="es">${v.es}</span></div>`).join("")}</div></section>` : ""}
        <div class="cta"><a class="btn primary big" href="#/practice/${lesson.id}">✏️ Practicar (${(lesson.exercises || []).length} ejercicios)</a></div>
        <div class="row between lesson-nav">
          ${nav.prev ? `<a class="btn ghost" href="#/lesson/${nav.prev.id}">← ${esc(nav.prev.title)}</a>` : "<span></span>"}
          ${nav.next && lessonUnlocked(nav.next, level) ? `<a class="btn ghost" href="#/lesson/${nav.next.id}">${esc(nav.next.title)} →</a>` : ""}
        </div>
      </article>`;
  }

  function viewPractice(id) {
    setNav("");
    const ref = LESSON_BY_ID[id];
    if (!ref) return notFound();
    const { lesson, level } = ref;
    if (!lessonUnlocked(lesson, level)) { location.hash = "#/level/" + level.id; return; }
    const prevRec = store.lessons[id];
    const repeat = !!(prevRec && prevRec.attempts);
    app().innerHTML = `${crumbs([["Inicio", "#/"], [level.code, "#/level/" + level.id], [lesson.title, "#/lesson/" + id], ["Práctica"]])}
      <h1 class="practice-title">✏️ ${esc(lesson.title)}</h1>
      ${repeat ? `<p class="muted">🔀 Repetición: el orden de las preguntas y de las respuestas es aleatorio.</p>` : ""}<div id="stage"></div>`;
    runStepper($("#stage"), lesson.exercises || [], {
      immediate: true, shuffle: repeat,
      onDone({ score, items }) {
        const before = lessonPassed(id);
        recordErrors(items, "lesson");
        const rec = recordLesson(lesson, score, items);
        const nav = lessonNav(lesson, level);
        const nErr = errorList("all").filter(e => e.lesson === id).length;
        const stage = $("#stage");
        stage.innerHTML = resultHTML(score, rec.passed && !before ? "¡Lección superada! 🎉" : score >= PASS_LESSON ? "¡Muy bien!" : "Sigue practicando",
          "Has alcanzado el 70 % necesario." + (nav.next ? " La siguiente lección está desbloqueada." : ""),
          "Necesitas un 70 % para superar la lección. Repasa la teoría y vuelve a intentarlo." + (rec.passed ? " (Ya la tenías superada.)" : ""), PASS_LESSON) +
          `${nErr ? `<p class="center muted">Tienes ${nErr} error(es) en esta lección. <a href="#/errors/lesson/${id}">🛠️ Corrígelos aquí</a> sin repetir la lección entera y subirá tu porcentaje.</p>` : ""}
          <div class="row center">
            <a class="btn ghost" href="#/lesson/${id}">📘 Volver a la teoría</a>
            <button type="button" class="btn ghost" id="again">🔁 Repetir</button>
            ${rec.passed && nav.next ? `<a class="btn primary" href="#/lesson/${nav.next.id}">Siguiente: ${esc(nav.next.title)} →</a>` : `<a class="btn primary" href="#/level/${level.id}/${lesson.section}">Volver al apartado</a>`}
          </div>`;
        const rev = reviewSection(items);
        if (rev) stage.appendChild(rev);
        $("#again").addEventListener("click", () => viewPractice(id));
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  function viewTest(levelId) {
    setNav("");
    const lv = LEVEL_BY_ID[levelId];
    if (!lv) return notFound();
    if (!levelUnlocked(lv)) { location.hash = "#/"; return; }
    const auto = ["mc", "tf", "fill", "order", "match", "translate", "dictation"];
    const pools = SECTIONS.map(s => shuffle(sectionLessons(lv, s.id).flatMap(l => (l.exercises || []).filter(e => auto.includes(e.type)))));
    const chosen = [];
    pools.forEach((p, i) => chosen.push(...p.splice(0, SECTIONS[i].id === "grammar" ? 9 : 3)));
    let k = 0;
    while (chosen.length < 20 && pools.some(p => p.length)) { const p = pools[k++ % pools.length]; if (p.length) chosen.push(p.shift()); }
    const list = shuffle(chosen).slice(0, 20);
    app().innerHTML = `${crumbs([["Inicio", "#/"], [lv.code, "#/level/" + lv.id], ["Prueba de nivel"]])}
      <h1 class="practice-title">📝 Prueba de nivel ${esc(lv.code)}</h1>
      <p class="muted">No verás la corrección hasta el final, como en un examen. Aprobado: 60 %.</p><div id="stage"></div>`;
    runStepper($("#stage"), list, {
      immediate: false, shuffle: true,
      onDone({ score, items }) {
        recordErrors(items, "test");
        const rec = recordResult("tests", lv.id, score);
        const next = LEVELS[LEVELS.indexOf(lv) + 1];
        const exs = EXAMS.filter(e => e.requires === lv.id), ex = exs[0];
        const stage = $("#stage");
        stage.innerHTML = resultHTML(score, score >= PASS ? `¡Has superado ${esc(lv.code)}! 🎉` : "Todavía no",
          (next ? `Se ha desbloqueado <b>${esc(next.code)}: ${esc(next.title)}</b>.` : "") + (ex ? ` Ya puedes hacer ${exs.length > 1 ? `los <b>${exs.length} simulacros</b> de ${esc(ex.code)}` : `el <b>${esc(ex.title)}</b>`}.` : ""),
          "Necesitas un 60 %. Repasa las lecciones en las que has fallado y vuelve a intentarlo.") +
          `<div class="row center"><button type="button" class="btn ghost" id="again">🔁 Repetir la prueba</button>
          ${rec.passed && ex ? `<a class="btn primary" href="${exs.length > 1 ? "#/exams" : "#/exam/" + ex.id}">🎓 Ir ${exs.length > 1 ? "a los simulacros" : "al simulacro"}</a>` : ""}
          ${rec.passed && next ? `<a class="btn primary" href="#/level/${next.id}">Ir a ${esc(next.code)} →</a>` : `<a class="btn ghost" href="#/level/${lv.id}">Volver al nivel</a>`}</div>`;
        const rev = reviewSection(items);
        if (rev) stage.appendChild(rev);
        $("#again").addEventListener("click", () => viewTest(levelId));
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  // ---------------------------------------------------------------- mis errores
  function errPreview(ex) {
    const t = ex.q || ex.prompt || (ex.pairs ? ex.pairs.map(p => p[0]).join(" · ") : "") || ex.source || ex.text || (ex.type === "dictation" ? "Dictado" : "");
    const s = strip(t).replace(/\s+/g, " ").trim();
    return esc(s.length > 140 ? s.slice(0, 137) + "…" : s);
  }

  function viewErrors(levelId) {
    setNav("errors");
    if (levelId && !LEVEL_BY_ID[levelId]) levelId = "";
    const all = errorList("all", levelId);
    const lvls = LEVELS.filter(lv => errorList("all", lv.id).length || lv.id === levelId);
    const suffix = levelId ? "/" + levelId : "";
    app().innerHTML = `<h1>❗ Mis errores</h1>
      <p>Aquí se guarda cada ejercicio que has fallado (o acertado solo en parte) en las lecciones y en las pruebas de nivel, separado por apartado.
      Haz un <b>examen de errores</b>: los que aciertes desaparecen de la lista y <b>suben el porcentaje de aciertos</b> de su lección (y pueden hacer que la superes).</p>
      <div class="row between err-head">
        <div class="err-stats"><div><b>${all.length}</b> errores pendientes</div><div><b class="ok">${store.errorsFixed || 0}</b> errores superados</div></div>
        <label>Nivel: <select id="errlv"><option value="">Todos los niveles</option>${lvls.map(lv => `<option value="${lv.id}" ${lv.id === levelId ? "selected" : ""}>${esc(lv.code)} · ${esc(lv.title)}</option>`).join("")}</select></label>
      </div>
      ${all.length ? "" : `<div class="result pass"><div class="big">🎉</div><h2>No tienes errores pendientes</h2><p>Cuando falles un ejercicio en una lección o en una prueba de nivel, aparecerá aquí para que lo repases.</p></div>`}
      <div class="err-grid">
        ${[{ id: "all", icon: "🧩", short: "Todos los apartados", long: "Mezcla de todos tus errores" }].concat(SECTIONS).map(s => {
          const n = s.id === "all" ? all.length : errorList(s.id, levelId).length;
          return `<div class="err-card ${n ? "" : "empty"} ${s.id === "all" ? "all" : ""}"><div class="err-icon">${s.icon}</div><div class="err-body"><h3>${esc(s.short)}</h3><p>${n} ${n === 1 ? "error" : "errores"}</p></div>
            ${n ? `<a class="btn primary" href="#/errors/exam/${s.id}${suffix}">📝 Examen${n > 20 ? " (20)" : ""}</a>` : `<span class="muted">—</span>`}</div>`;
        }).join("")}
      </div>
      ${SECTIONS.map(s => {
        const list = errorList(s.id, levelId).sort((a, b) => (b.count - a.count) || String(b.last).localeCompare(String(a.last)));
        if (!list.length) return "";
        return `<details class="blk err-list" ${list.length <= 8 ? "open" : ""}><summary><b>${s.icon} ${s.long}</b> <small>(${list.length})</small></summary><ul>
          ${list.map(e => `<li><span class="pill">${esc(e.level.code)}</span> <span class="err-type">${esc(TYPE_LABEL[e.ex.type] || e.ex.type)}</span>
            <div class="err-q">${errPreview(e.ex) || "<i>(ejercicio)</i>"}</div>
            <div class="meta"><a href="#/lesson/${e.lesson}">📘 ${esc(e.lessonObj.title)}</a> · fallado ${e.count} ${e.count === 1 ? "vez" : "veces"}${e.origin === "test" ? " · en la prueba de nivel" : ""} · <a href="#/errors/lesson/${e.lesson}">🛠️ Corregir errores de esta lección</a></div></li>`).join("")}
        </ul></details>`;
      }).join("")}`;
    $("#errlv").addEventListener("change", e => { location.hash = "#/errors" + (e.target.value ? "/level/" + e.target.value : ""); });
  }

  function viewErrorExam(section, levelId, lessonId) {
    setNav("errors");
    if (section !== "all" && !SEC[section]) return notFound();
    const lref = lessonId && LESSON_BY_ID[lessonId];
    if (lessonId && !lref) return notFound();
    if (levelId && !LEVEL_BY_ID[levelId]) levelId = "";
    const pool = errorList(section, levelId, lessonId);
    const back = lref ? "#/level/" + lref.level.id + "/" + lref.lesson.section : levelId ? "#/level/" + levelId : "#/errors";
    const backLabel = lref ? "Volver a " + lref.level.code : levelId ? "Volver a " + LEVEL_BY_ID[levelId].code : "Volver a Mis errores";
    if (!pool.length) { toast("No hay errores pendientes aquí."); location.hash = back; return; }
    const list = shuffle(pool).slice(0, 20);
    const name = lref ? lref.lesson.title : (section === "all" ? "todos los apartados" : SEC[section].short) + (levelId ? " · " + LEVEL_BY_ID[levelId].code : "");
    const before0 = lref ? lessonErrInfo(lessonId) : null;
    app().innerHTML = `${crumbs(lref ? [["Inicio", "#/"], [lref.level.code, "#/level/" + lref.level.id], [lref.lesson.title, "#/lesson/" + lessonId], ["Corregir errores"]]
        : levelId ? [["Inicio", "#/"], [LEVEL_BY_ID[levelId].code, "#/level/" + levelId], ["Examen de errores"]] : [["Inicio", "#/"], ["Mis errores", "#/errors"], ["Examen de errores"]])}
      <h1 class="practice-title">${lref ? "🛠️ Corregir errores" : "📝 Examen de errores"} · ${esc(name)}</h1>
      <p class="muted">${list.length} ejercicios que fallaste, en orden aleatorio y sin corrección hasta el final. Cada uno que aciertes del todo sale de tu lista y suma a tu lección${before0 && before0.cur !== null && before0.potential > before0.cur ? ` (ahora ${pct(before0.cur)}; hasta ${pct(before0.potential)} si los aciertas todos)` : ""}.</p><div id="stage"></div>`;
    runStepper($("#stage"), list.map(e => e.ex), {
      immediate: false, shuffle: true,
      onDone({ score, items }) {
        const changes = {};
        let fixed = 0;
        items.forEach(it => {
          const r = EX_REF.get(it.ex);
          if (!r || it.grade().score < 1) return;
          fixed++;
          const before = lessonPassed(r.lesson.id);
          const ch = fixError(errKey(r.lesson.id, r.i));
          if (ch) {
            const c = changes[r.lesson.id] || (changes[r.lesson.id] = { lesson: r.lesson, level: r.level, before: ch.before, wasPassed: before });
            c.after = ch.after;
          }
        });
        recordErrors(items, "errors");
        const left = errorList(section, levelId, lessonId).length;
        const ch = Object.values(changes);
        const stage = $("#stage");
        stage.innerHTML = resultHTML(score, `Has superado ${fixed} de ${items.length} errores`,
          "¡Muy bien! Esos errores ya no están en tu lista.", fixed ? "Los que has acertado ya no están en tu lista; repasa la teoría de los demás y vuelve a intentarlo." : "Repasa la teoría de estas lecciones y vuelve a intentarlo.", PASS_LESSON) +
          (ch.length ? `<section class="blk"><h3>📈 Lecciones que han mejorado</h3><ul class="check">${ch.map(c => `<li class="hit">${esc(c.level.code)} · <a href="#/lesson/${c.lesson.id}">${esc(c.lesson.title)}</a>: ${pct(c.before)} → <b>${pct(c.after)}</b>${!c.wasPassed && c.after >= PASS_LESSON ? " · ✅ ¡ahora superada!" : ""}</li>`).join("")}</ul></section>` : "") +
          `<div class="row center">${left ? `<button type="button" class="btn primary" id="again">🔁 Seguir corrigiendo (${left} pendientes)</button>` : ""}${lref ? `<a class="btn ghost" href="#/lesson/${lessonId}">📘 Volver a la lección</a>` : ""}<a class="btn ghost" href="${back}">${esc(backLabel)}</a>${levelId || lref ? `<a class="btn ghost" href="#/errors">❗ Mis errores</a>` : ""}</div>`;
        const rev = reviewSection(items);
        if (rev) stage.appendChild(rev);
        if (left) $("#again").addEventListener("click", () => viewErrorExam(section, levelId, lessonId));
        updateErrBadge();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  function updateErrBadge() {
    const b = $("#err-count");
    if (!b) return;
    const n = errorList("all").length;
    b.textContent = n; b.hidden = !n;
  }

  function viewExams() {
    setNav("exams");
    const groups = [];
    EXAMS.forEach(e => { let g = groups.find(x => x.code === e.code); if (!g) groups.push(g = { code: e.code, list: [] }); g.list.push(e); });
    app().innerHTML = `<h1>🎓 Simulacros de examen oficial</h1>
      <p>Para cada nivel del MCER hay simulacros con el formato de varios exámenes oficiales: <b>Goethe-Zertifikat</b>, <b>telc</b> y <b>ÖSD</b> (módulos Lesen, Hören, Schreiben y Sprechen; el Goethe incluye además una prueba de <b>mediación</b>). Cada módulo se aprueba con un 60 %.</p>
      <p class="muted">Son simulacros no oficiales con contenido original. Cuando los apruebes, practica con el modelo oficial de cada entidad (enlaces en cada examen) y ¡inscríbete en el examen real! Un simulacro se desbloquea al superar el nivel requerido.</p>
      ${groups.map(g => `<section class="exam-group"><h2><span class="level-code small cefr-${esc(g.code)}">${esc(g.code)}</span> Nivel ${esc(g.code)}</h2>
        <div class="exams">${g.list.map(examCard).join("")}</div></section>`).join("") || `<p class="muted">No hay exámenes cargados.</p>`}`;
    lockLinks("Completa antes el nivel correspondiente (o desbloquéalo con «Modo Desbloqueo» en el menú lateral).");
  }

  function viewExam(id) {
    setNav("exams");
    const ex = EXAM_BY_ID[id];
    if (!ex) return notFound();
    if (!examUnlocked(ex)) { toast("Simulacro bloqueado: completa antes " + ((LEVEL_BY_ID[ex.requires] || {}).code || "")); location.hash = "#/exams"; return; }
    const st = examStatus(ex);
    const links = [].concat(ex.officialUrl ? [{ label: "Material oficial de práctica: " + (ex.officialName || ""), url: ex.officialUrl }] : [], ex.extraLinks || []);
    app().innerHTML = `${crumbs([["Inicio", "#/"], ["Exámenes", "#/exams"], [ex.code + " · " + (ex.provider || "Goethe-Institut")]])}
      <header class="page-head"><div class="level-code big cefr-${esc(ex.code)}">${esc(ex.code)}</div><div><h1>${esc(ex.title)}</h1><p>${ex.description || ""}</p></div></header>
      ${st.all ? `<div class="result pass"><div class="big">🏆</div><h2>¡Has aprobado todos los módulos!</h2><p>Estás preparado/a para presentarte al <b>${esc(ex.officialName || ex.title)}</b>. Haz el modelo oficial para confirmarlo e inscríbete en un centro examinador.</p></div>` : ""}
      <div class="modules">${(ex.modules || []).map(m => {
        const r = st.rec[m.id];
        const n = m.parts.reduce((a, p) => a + (p.exercises || []).length, 0);
        return `<div class="module-card ${r && r.passed ? "done" : ""}"><div class="mod-icon">${(SEC[m.section] || {}).icon || "📄"}</div>
          <div class="mod-body"><h3>${esc(m.title)}</h3><p>${(SEC[m.section] || {}).long || ""}</p>
          <span class="meta">${m.parts.length} partes · ${n} tareas · ${m.minutes || "?"} min${r ? ` · mejor: ${pct(r.best)} ${r.passed ? "✅" : "❌"}` : ""}</span></div>
          <a class="btn primary" href="#/exam/${ex.id}/${m.id}">${r ? "Repetir" : "Empezar"}</a></div>`;
      }).join("")}</div>
      ${links.length ? `<section class="links"><h3>🔗 Enlaces oficiales</h3><ul>${links.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("")}</ul></section>` : ""}`;
  }

  function viewExamModule(id, modId) {
    setNav("exams");
    const ex = EXAM_BY_ID[id];
    const mod = ex && (ex.modules || []).find(m => m.id === modId);
    if (!mod) return notFound();
    if (!examUnlocked(ex)) { location.hash = "#/exams"; return; }
    let n = 0;
    const parts = mod.parts.map(p => ({ p, items: (p.exercises || []).map(e => makeExercise(e, ++n)) }));
    let idx = 0, left = (mod.minutes || 30) * 60, finished = false;
    app().innerHTML = `${crumbs([["Exámenes", "#/exams"], [ex.code, "#/exam/" + ex.id], [mod.title]])}
      <div class="exam-bar"><b>${esc(ex.code)} · ${esc(mod.title)}</b><span class="part-label"></span><span class="timer"></span></div>
      <div id="stage"></div>
      <div class="row between exam-nav"><button type="button" class="btn ghost" id="prev">← Anterior</button><button type="button" class="btn primary" id="next">Siguiente →</button></div>`;
    const stage = $("#stage"), prev = $("#prev"), next = $("#next");
    const drawTimer = () => {
      const t = $(".timer"); if (!t) return;
      const s = Math.max(0, left);
      t.textContent = "⏱ " + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
      t.classList.toggle("low", s < 120);
    };
    const timer = setInterval(() => { left--; drawTimer(); if (left <= 0) { toast("¡Se ha acabado el tiempo!"); finish(); } }, 1000);
    drawTimer();
    onLeave(() => clearInterval(timer));
    function show() {
      TTS.stop();
      const { p, items } = parts[idx];
      stage.innerHTML = `<section class="part"><h2>${esc(p.title || "Teil " + (idx + 1))}</h2>${p.instructions ? `<div class="instructions">${nl2br(p.instructions)}</div>` : ""}${(p.blocks || []).map(renderBlock).join("")}<div class="part-items"></div></section>`;
      items.forEach(it => $(".part-items", stage).appendChild(it.el));
      $(".part-label").textContent = `Parte ${idx + 1} de ${parts.length}`;
      prev.disabled = idx === 0;
      next.textContent = idx === parts.length - 1 ? "✅ Entregar" : "Siguiente →";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer); TTS.stop();
      const all = parts.flatMap(x => x.items);
      const score = all.length ? all.reduce((s, it) => s + it.grade().score, 0) / all.length : 0;
      const rec = store.exams[ex.id] || (store.exams[ex.id] = {});
      rec[mod.id] = mergeResult(rec[mod.id], score);
      save();
      $(".exam-nav").remove();
      $(".timer").textContent = "";
      stage.innerHTML = resultHTML(score, `${esc(mod.title)}: ${score >= PASS ? "bestanden ✅" : "nicht bestanden"}`,
        "¡Enhorabuena! Has superado este módulo.", "Necesitas un 60 % para aprobar el módulo. Revisa la corrección y vuelve a intentarlo.") +
        `<div class="part-scores">${parts.map((x, i) => { const s = x.items.length ? x.items.reduce((a, it) => a + it.grade().score, 0) / x.items.length : 0; return `<div><b>${esc(x.p.title || "Teil " + (i + 1))}</b>${progressBar(s)}<span>${pct(s)}</span></div>`; }).join("")}</div>
        <div class="row center"><a class="btn ghost" href="#/exam/${ex.id}">Volver al examen</a><button type="button" class="btn ghost" id="again">🔁 Repetir módulo</button></div>
        <h2>Corrección detallada</h2>`;
      parts.forEach(({ p, items }) => {
        const sec = frag(`<section class="part"><h3>${esc(p.title || "")}</h3>${(p.blocks || []).map(renderBlock).join("")}<div class="part-items"></div></section>`);
        items.forEach(it => { it.reveal(); $(".part-items", sec).appendChild(it.el); });
        stage.appendChild(sec);
      });
      $("#again").addEventListener("click", () => viewExamModule(id, modId));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    prev.addEventListener("click", () => { if (idx > 0) { idx--; show(); } });
    next.addEventListener("click", () => {
      if (idx < parts.length - 1) { idx++; show(); return; }
      const missing = parts.flatMap(x => x.items).filter(it => !it.answered()).length;
      if (confirm(missing ? `Te quedan ${missing} tareas sin responder. ¿Entregar de todos modos?` : "¿Entregar el módulo?")) finish();
    });
    show();
  }

  function viewGrammar() {
    setNav("grammar");
    app().innerHTML = `<h1>📘 Gramática</h1>
      <p>Todos los temas de gramática del curso, ordenados por nivel. Usa el buscador para encontrar un tema o un ejemplo.</p>
      <input type="search" id="q" class="search" placeholder="Buscar: dativo, Perfekt, weil, adjetivos…">
      <div id="glist"></div>`;
    const draw = () => {
      const q = norm($("#q").value);
      $("#glist").innerHTML = LEVELS.map(lv => {
        const ls = sectionLessons(lv, "grammar").filter(l => !q || norm(l.title + " " + (l.summary || "") + " " + JSON.stringify(l.theory || [])).includes(q));
        if (!ls.length) return "";
        return `<section class="glevel"><h2>${esc(lv.code)} · ${esc(lv.title)}</h2><div class="lessons">${ls.map(l => {
          const un = lessonUnlocked(l, lv), r = store.lessons[l.id];
          return `<a class="lesson-card ${un ? "" : "locked"} ${r && r.passed ? "done" : ""}" href="${un ? "#/lesson/" + l.id : "#/grammar"}" ${un ? "" : 'data-locked="1"'}><div class="lesson-n">${r && r.passed ? "✓" : un ? "📘" : "🔒"}</div><div class="lesson-body"><h3>${esc(l.title)}</h3><p>${l.summary || ""}</p></div></a>`;
        }).join("")}</div></section>`;
      }).join("") || `<p class="muted">Sin resultados.</p>`;
      lockLinks("Tema bloqueado. Desbloquea su nivel con «Modo Desbloqueo» (menú lateral) si quieres consultarlo ya.");
    };
    $("#q").addEventListener("input", draw);
    draw();
  }

  function viewVocab(levelId) {
    setNav("vocab");
    const avail = LEVELS.filter(levelUnlocked);
    const lv = LEVEL_BY_ID[levelId] && levelUnlocked(LEVEL_BY_ID[levelId]) ? LEVEL_BY_ID[levelId] : avail[avail.length - 1];
    if (!lv) { app().innerHTML = noContent(); return; }
    const seen = new Set();
    const words = (lv.lessons || []).filter(l => lessonUnlocked(l, lv)).flatMap(l => l.vocab || [])
      .filter(v => { const k = norm(v.de); if (seen.has(k)) return false; seen.add(k); return true; });
    let dir = "de", queue = shuffle(words), known = 0;
    app().innerHTML = `<h1>🃏 Vocabulario</h1>
      <div class="row"><label>Nivel: <select id="lvsel">${avail.map(l => `<option value="${l.id}" ${l === lv ? "selected" : ""}>${esc(l.code)} · ${esc(l.title)}</option>`).join("")}</select></label>
      <label>Dirección: <select id="dir"><option value="de">Alemán → español</option><option value="es">Español → alemán</option></select></label></div>
      <p class="muted">${words.length} palabras de las lecciones desbloqueadas de este nivel. Toca la tarjeta para darle la vuelta.</p>
      <div id="cardzone"></div>`;
    $("#lvsel").addEventListener("change", e => { location.hash = "#/vocab/" + e.target.value; });
    $("#dir").addEventListener("change", e => { dir = e.target.value; draw(); });
    function draw() {
      const z = $("#cardzone");
      if (!words.length) { z.innerHTML = `<p>No hay vocabulario todavía.</p>`; return; }
      if (!queue.length) {
        z.innerHTML = `<div class="result pass"><div class="big">🎉</div><h2>¡Has repasado todas las palabras!</h2><button type="button" class="btn primary" id="restart">Empezar de nuevo</button></div>`;
        $("#restart").onclick = () => { queue = shuffle(words); known = 0; draw(); };
        return;
      }
      const w = queue[0];
      const front = dir === "de" ? w.de : w.es, back = dir === "de" ? w.es : w.de;
      z.innerHTML = `<div class="flash" tabindex="0"><div class="face">${front}</div><div class="back" hidden>${back}</div><div class="flip-hint">toca para girar</div></div>
        <div class="row center">${sayBtn(w.de, "🔊 Escuchar")}<button type="button" class="btn bad" id="no">✖ No la sabía</button><button type="button" class="btn good" id="yes">✔ La sabía</button></div>
        <p class="center muted">Sabidas: ${known} · Quedan: ${queue.length}</p>`;
      const card = $(".flash");
      let flipped = false;
      card.addEventListener("click", () => { flipped = !flipped; $(".back", card).hidden = !flipped; if (flipped && dir === "es") TTS.say(w.de); });
      $("#yes").onclick = () => { queue.shift(); known++; draw(); };
      $("#no").onclick = () => { queue.push(queue.shift()); draw(); };
      if (dir === "de") TTS.say(w.de);
    }
    draw();
  }

  function viewSettings() {
    setNav("settings");
    const s = store.settings;
    app().innerHTML = `<h1>⚙️ Ajustes</h1>
      <section class="blk"><h3>Voz alemana</h3>
        <p class="muted">La app usa las voces instaladas en tu navegador o sistema. En Microsoft Edge, las voces «Online (Natural)» suenan muy bien. ${TTS.voices.length ? "" : "⚠️ No se ha detectado ninguna voz alemana: instala el paquete de voz alemán en Windows (Configuración → Hora e idioma → Voz) o usa Chrome/Edge."}</p>
        <label>Voz: <select id="voice"><option value="">Automática</option>${TTS.voices.map(v => `<option ${v.name === s.voice ? "selected" : ""}>${esc(v.name)}</option>`).join("")}</select></label>
        <label>Velocidad: <input type="range" id="rate" min="0.5" max="1.3" step="0.05" value="${s.rate}"> <span id="ratev">${s.rate}</span></label>
        <div class="row"><button type="button" class="btn ghost" data-say="Guten Tag! Ich heiße Anna und ich lerne Deutsch.">🔊 Probar voz</button></div></section>
      <section class="blk"><h3>Micrófono</h3><p>${SR ? "✅ Tu navegador admite reconocimiento de voz en alemán (necesita conexión a Internet y permiso de micrófono)." : "❌ Tu navegador no admite reconocimiento de voz. Usa Google Chrome o Microsoft Edge. Mientras tanto, los ejercicios orales usan autoevaluación."}</p></section>
      <section class="blk"><h3>Copia de seguridad</h3>
        <p class="muted">El progreso se guarda en este navegador. Puedes exportarlo para no perderlo o llevarlo a otro equipo.</p>
        <div class="row"><button type="button" class="btn ghost" id="exp">⬇️ Exportar progreso</button><label class="btn ghost">⬆️ Importar<input type="file" id="imp" accept="application/json" hidden></label><button type="button" class="btn bad" id="reset">🗑️ Borrar todo el progreso</button></div></section>`;
    $("#voice").addEventListener("change", e => { s.voice = e.target.value; save(); });
    $("#rate").addEventListener("input", e => { s.rate = +e.target.value; $("#ratev").textContent = s.rate; save(); });
    $("#exp").addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(store, null, 2)], { type: "application/json" }));
      a.download = "deutsch-lernen-progreso.json"; a.click();
    });
    $("#imp").addEventListener("change", e => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(t => { const d = JSON.parse(t); if (!d.lessons) throw new Error("formato"); localStorage.setItem(KEY, JSON.stringify(d)); location.reload(); }).catch(() => toast("Fichero no válido."));
    });
    $("#reset").addEventListener("click", () => { if (confirm("¿Seguro que quieres borrar todo tu progreso?")) { localStorage.removeItem(KEY); location.hash = "#/"; location.reload(); } });
  }

  function notFound() { app().innerHTML = `<div class="empty"><h2>Página no encontrada</h2><a class="btn primary" href="#/">Ir al inicio</a></div>`; }

  // ---------------------------------------------------------------- router
  function route() {
    runCleanups();
    updateErrBadge();
    const [a, b, c, d] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    switch (a) {
      case undefined: return viewHome();
      case "errors": return b === "exam" ? viewErrorExam(c, d) : b === "lesson" ? viewErrorExam("all", "", c) : viewErrors(b === "level" ? c : "");
      case "level": return viewLevel(b, c);
      case "lesson": return viewLesson(b);
      case "practice": return viewPractice(b);
      case "test": return viewTest(b);
      case "exams": return viewExams();
      case "exam": return c ? viewExamModule(b, c) : viewExam(b);
      case "grammar": return viewGrammar();
      case "vocab": return viewVocab(b);
      case "settings": return viewSettings();
      default: return notFound();
    }
  }
  TTS.init();
  window.addEventListener("hashchange", () => { route(); window.scrollTo(0, 0); const sn = $("#sidenav"); if (sn) sn.classList.remove("open"); });
  route();

  // menú lateral fijo (en móvil se despliega con ☰)
  const side = $("#sidenav"), menuBtn = $("#menu-toggle");
  if (menuBtn && side) menuBtn.addEventListener("click", e => { e.stopPropagation(); side.classList.toggle("open"); });
  document.addEventListener("click", e => { if (side && !side.contains(e.target)) side.classList.remove("open"); });

  // modo claro / oscuro
  const THEME_KEY = "deutsch-lernen-theme", themeBtn = $("#theme-toggle");
  const applyTheme = dark => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    if (themeBtn) themeBtn.setAttribute("aria-checked", dark ? "true" : "false");
  };
  applyTheme(document.documentElement.dataset.theme === "dark");
  if (themeBtn) themeBtn.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    applyTheme(dark);
    try { localStorage.setItem(THEME_KEY, dark ? "dark" : "light"); } catch (e) {}
  });

  // modo desbloqueo: desplegable (hacia arriba) con un check por nivel
  const unlockBox = $("#unlock"), unlockBtn = $("#unlock-toggle"), unlockPanel = $("#unlock-panel");
  if (unlockBox && unlockBtn && unlockPanel) {
    const countEl = $("#unlock-count");
    const refreshCount = () => {
      const n = LEVELS.filter(forcedOpen).length;
      countEl.textContent = n; countEl.hidden = !n;
    };
    unlockPanel.innerHTML = LEVELS.map(lv => `<label class="unl-opt"><input type="checkbox" data-level="${esc(lv.id)}" ${forcedOpen(lv) ? "checked" : ""}>
      <span class="unl-name">${esc(lv.code)} Niveau</span></label>`).join("");
    refreshCount();
    const setOpen = open => {
      unlockBox.classList.toggle("open", open); unlockBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) { // la lista se despliega hacia abajo y se ajusta al espacio disponible
        const nav = unlockBox.closest(".sidenav"), room = (nav ? nav.getBoundingClientRect().bottom : window.innerHeight) - unlockBtn.getBoundingClientRect().bottom - 16;
        unlockPanel.style.maxHeight = Math.max(120, room) + "px";
      }
    };
    unlockBtn.addEventListener("click", e => { e.stopPropagation(); setOpen(!unlockBox.classList.contains("open")); });
    document.addEventListener("click", e => { if (!unlockBox.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
    unlockPanel.addEventListener("change", e => {
      const cb = e.target, id = cb.dataset.level;
      if (!id) return;
      if (cb.checked) store.settings.unlocked[id] = true; else delete store.settings.unlocked[id];
      save(); refreshCount(); route();
      const name = cb.parentNode.querySelector(".unl-name");
      const fx = document.createElement("em");
      fx.className = "unl-fx " + (cb.checked ? "ok" : "bad");
      fx.textContent = cb.checked ? "✓" : "✕";
      fx.addEventListener("animationend", () => fx.remove());
      name.appendChild(fx);
    });
  }

  // widget: hora local y tiempo en las principales ciudades alemanas (Open-Meteo, sin clave)
  const CITIES = [
    { n: "Múnich", lat: 48.137, lon: 11.575 }, { n: "Berlín", lat: 52.520, lon: 13.405 }, { n: "Frankfurt", lat: 50.110, lon: 8.682 },
    { n: "Düsseldorf", lat: 51.227, lon: 6.773 }, { n: "Dortmund", lat: 51.514, lon: 7.468 }, { n: "Hamburgo", lat: 53.551, lon: 9.994 },
    { n: "Colonia", lat: 50.938, lon: 6.960 }
  ];
  const CITY_SECONDS = 10;
  const WMO = c => c === 0 ? ["☀️", "Despejado"] : c <= 2 ? ["🌤️", "Poco nuboso"] : c === 3 ? ["☁️", "Nublado"] : c <= 48 ? ["🌫️", "Niebla"]
    : c <= 57 ? ["🌦️", "Llovizna"] : c <= 67 ? ["🌧️", "Lluvia"] : c <= 77 ? ["❄️", "Nieve"] : c <= 82 ? ["🌧️", "Chubascos"] : c <= 86 ? ["🌨️", "Nevadas"] : ["⛈️", "Tormenta"];
  let weather = [], cityIdx = 0;
  function tickClock() {
    const d = new Date();
    $("#w-clock").textContent = d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
    $("#w-date").textContent = d.toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" });
  }
  function paintWeather() {
    const city = CITIES[cityIdx], c = weather[cityIdx];
    const [icon, desc] = c ? WMO(c.weather_code) : ["🌐", "sin conexión"];
    $("#w-icon").textContent = icon;
    $("#w-temp").textContent = c ? Math.round(c.temperature_2m) + " °C" : "--";
    $("#w-city").textContent = city.n;
    $("#w-desc").textContent = desc;
    $("#widget").title = "Tiempo en " + city.n + " · hora local";
  }
  function rotateCity() {
    const box = $("#w-weather");
    box.classList.add("swap");
    setTimeout(() => { cityIdx = (cityIdx + 1) % CITIES.length; paintWeather(); box.classList.remove("swap"); }, 500);
  }
  async function loadWeather() {
    try {
      const url = "https://api.open-meteo.com/v1/forecast?latitude=" + CITIES.map(c => c.lat).join(",") + "&longitude=" + CITIES.map(c => c.lon).join(",")
        + "&current=temperature_2m,weather_code&timezone=Europe%2FBerlin";
      const j = await (await fetch(url)).json();
      weather = (Array.isArray(j) ? j : [j]).map(x => x.current);
    } catch (e) { /* se conservan los últimos datos */ }
    paintWeather();
  }
  tickClock(); setInterval(tickClock, 15000);
  paintWeather(); loadWeather(); setInterval(loadWeather, 15 * 60000);
  setInterval(rotateCity, CITY_SECONDS * 1000);

  // eslogan del título: alterna español/alemán con el mismo fundido
  const TAGLINES = ["Aprende alemán de una manera sencilla", "Lerne Deutsch auf einfache Weise"];
  let tagIdx = 0;
  const tag = $("#tagline");
  if (tag) setInterval(() => {
    tag.classList.add("swap");
    setTimeout(() => { tagIdx = (tagIdx + 1) % TAGLINES.length; tag.textContent = TAGLINES[tagIdx]; tag.classList.remove("swap"); }, 500);
  }, CITY_SECONDS * 1000);
})();
