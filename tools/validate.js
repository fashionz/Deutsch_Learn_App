// Uso: node tools/validate.js [data/a1-1.js ...]   (sin argumentos valida todos los ficheros de data/)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dataDir = path.join(__dirname, "..", "data");
const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs.readdirSync(dataDir).filter(f => f.endsWith(".js")).map(f => path.join(dataDir, f));

const SECTIONS = ["grammar", "reading", "listening", "writing", "speaking", "mediation"];
const BLOCKS = ["text", "table", "examples", "tip", "warning", "reading", "dialogue", "audio"];
const EX = ["mc", "tf", "fill", "order", "match", "translate", "dictation", "speak", "write"];
let errors = 0, warnings = 0;
const err = (where, msg) => { errors++; console.log("ERROR  " + where + ": " + msg); };
const warn = (where, msg) => { warnings++; console.log("WARN   " + where + ": " + msg); };
const isStr = v => typeof v === "string" && v.trim().length > 0;

function checkBlock(b, where) {
  if (!b || !BLOCKS.includes(b.type)) return err(where, "tipo de bloque desconocido: " + (b && b.type));
  switch (b.type) {
    case "text": case "tip": case "warning": if (!isStr(b.html)) err(where, "falta html"); break;
    case "table":
      if (!Array.isArray(b.headers) || !Array.isArray(b.rows) || !b.rows.length) err(where, "tabla sin headers/rows");
      else b.rows.forEach((r, i) => { if (!Array.isArray(r) || r.length !== b.headers.length) err(where, "fila " + i + " con nº de columnas distinto"); });
      break;
    case "examples":
      if (!Array.isArray(b.items) || !b.items.length) err(where, "examples sin items");
      else b.items.forEach((it, i) => { if (!isStr(it.de) || !isStr(it.es)) err(where, "ejemplo " + i + " sin de/es"); });
      break;
    case "reading": if (!isStr(b.de)) err(where, "reading sin de"); break;
    case "dialogue":
      if (!Array.isArray(b.lines) || !b.lines.length) err(where, "dialogue sin lines");
      else b.lines.forEach((l, i) => { if (!isStr(l.de)) err(where, "línea " + i + " sin de"); });
      break;
    case "audio": if (!isStr(b.text) && !(Array.isArray(b.lines) && b.lines.length)) err(where, "audio sin text/lines"); break;
  }
}

function checkEx(e, where) {
  if (!e || !EX.includes(e.type)) return err(where, "tipo de ejercicio desconocido: " + (e && e.type));
  if (e.lines) (Array.isArray(e.lines) ? e.lines : []).forEach((l, i) => { if (!isStr(l.de)) err(where, "lines[" + i + "] sin de"); });
  switch (e.type) {
    case "mc":
      if (!isStr(e.q) || !Array.isArray(e.options) || e.options.length < 2) err(where, "mc sin q/options");
      else if (!Number.isInteger(e.answer) || e.answer < 0 || e.answer >= e.options.length) err(where, "mc answer fuera de rango");
      else if (new Set(e.options).size !== e.options.length) err(where, "mc con opciones repetidas");
      break;
    case "tf": if (!isStr(e.q) || typeof e.answer !== "boolean") err(where, "tf sin q/answer booleano"); break;
    case "fill": {
      const n = (e.q || "").split("___").length - 1;
      if (n < 1) err(where, "fill sin ___");
      else if (n === 1 && !(Array.isArray(e.answers) && e.answers.length) && !(Array.isArray(e.blanks) && e.blanks.length === 1)) err(where, "fill sin answers");
      else if (n > 1 && !(Array.isArray(e.blanks) && e.blanks.length === n && e.blanks.every(a => Array.isArray(a) && a.length))) err(where, "fill con " + n + " huecos necesita blanks de longitud " + n);
      break;
    }
    case "order": if (!isStr(e.q) || !Array.isArray(e.words) || e.words.length < 2) err(where, "order sin q/words"); break;
    case "match":
      if (!isStr(e.q) || !Array.isArray(e.pairs) || e.pairs.length < 2) err(where, "match sin pairs");
      else {
        if (e.pairs.some(p => !Array.isArray(p) || p.length !== 2)) err(where, "match pares mal formados");
        if (new Set(e.pairs.map(p => p[1])).size !== e.pairs.length) err(where, "match con valores derechos repetidos");
      }
      break;
    case "translate": if (!isStr(e.q) || !Array.isArray(e.answers) || !e.answers.length) err(where, "translate sin q/answers"); break;
    case "dictation": if (!isStr(e.audio)) err(where, "dictation sin audio"); break;
    case "speak":
      if (!isStr(e.prompt)) err(where, "speak sin prompt");
      if (!isStr(e.target) && !(Array.isArray(e.checklist) && e.checklist.length)) err(where, "speak necesita target o checklist");
      if (e.checklist && !isStr(e.model)) warn(where, "speak libre sin model");
      break;
    case "write":
      if (!isStr(e.prompt) || !Array.isArray(e.checklist) || !e.checklist.length || !isStr(e.model)) err(where, "write sin prompt/checklist/model");
      else e.checklist.forEach((c, i) => { if (!isStr(c.label) || !Array.isArray(c.keywords) || !c.keywords.length) err(where, "checklist " + i + " mal formada"); });
      break;
  }
  if (!["speak", "write", "dictation", "match"].includes(e.type) && !isStr(e.explain)) warn(where, "sin explain");
}

const ids = new Set();
for (const f of files) {
  const ctx = { window: {}, console };
  ctx.window.COURSE = { levels: [], exams: [] };
  ctx.COURSE = ctx.window.COURSE;
  try { vm.runInNewContext(fs.readFileSync(f, "utf8"), ctx, { filename: f }); }
  catch (e) { err(path.basename(f), "error de sintaxis/ejecución: " + e.message); continue; }
  const C = ctx.window.COURSE;
  for (const L of C.levels) {
    const w = path.basename(f) + ":" + L.id;
    ["id", "code", "cefr", "title", "description"].forEach(k => { if (!isStr(L[k])) err(w, "falta " + k); });
    if (!Array.isArray(L.lessons) || !L.lessons.length) { err(w, "sin lessons"); continue; }
    const counts = {};
    let exCount = 0, exByType = {};
    L.lessons.forEach((les, i) => {
      const lw = w + ":" + (les.id || "lesson" + i);
      if (!isStr(les.id)) err(lw, "lesson sin id");
      if (ids.has(les.id)) err(lw, "id duplicado");
      ids.add(les.id);
      if (!SECTIONS.includes(les.section)) err(lw, "section inválida: " + les.section);
      counts[les.section] = (counts[les.section] || 0) + 1;
      if (!isStr(les.title)) err(lw, "sin title");
      (les.theory || []).forEach((b, j) => checkBlock(b, lw + ":theory[" + j + "]"));
      (les.vocab || []).forEach((v, j) => { if (!isStr(v.de) || !isStr(v.es)) err(lw, "vocab[" + j + "] sin de/es"); });
      if (!Array.isArray(les.exercises) || !les.exercises.length) err(lw, "sin exercises");
      else les.exercises.forEach((e, j) => { checkEx(e, lw + ":ex[" + j + "]"); exCount++; exByType[e.type] = (exByType[e.type] || 0) + 1; });
    });
    console.log("OK     " + w + " -> lecciones " + JSON.stringify(counts) + " | ejercicios " + exCount + " " + JSON.stringify(exByType));
  }
  for (const X of C.exams) {
    const w = path.basename(f) + ":" + X.id;
    ["id", "code", "title", "requires"].forEach(k => { if (!isStr(X[k])) err(w, "falta " + k); });
    if (!Array.isArray(X.modules) || !X.modules.length) { err(w, "sin modules"); continue; }
    X.modules.forEach((m, i) => {
      const mw = w + ":" + (m.id || "module" + i);
      if (!SECTIONS.includes(m.section)) err(mw, "section inválida");
      if (!Array.isArray(m.parts) || !m.parts.length) return err(mw, "sin parts");
      let n = 0;
      m.parts.forEach((p, j) => {
        (p.blocks || []).forEach((b, k) => checkBlock(b, mw + ":part" + j + ":block" + k));
        (p.exercises || []).forEach((e, k) => { checkEx(e, mw + ":part" + j + ":ex" + k); n++; });
      });
      console.log("OK     " + mw + " -> " + m.parts.length + " partes, " + n + " ejercicios");
    });
  }
}
console.log("\n" + errors + " errores, " + warnings + " avisos");
process.exit(errors ? 1 : 0);
