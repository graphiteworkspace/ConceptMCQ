// Checks js/wordsmart-data.js: every word line parses, every story marks all of its 10 words,
// each word is in exactly one core story. Run: node tools/check_wordsmart.js
const fs = require("fs");
const src = fs.readFileSync(__dirname + "/../js/wordsmart-data.js", "utf8");
const { WS_WORD_LINES, WS_STORIES, WS_ORDER } = new Function(src + "; return { WS_WORD_LINES, WS_STORIES, WS_ORDER };")();
let bad = 0;
const fail = (m) => { bad++; console.log("FAIL:", m); };
const words = {};
WS_WORD_LINES.trim().split("\n").forEach((l, i) => {
  const p = l.split("|");
  if (p.length !== 7) return fail(`line ${i + 1} has ${p.length} fields: ${p[0]}`);
  const key = p[0].toLowerCase();
  if (words[key]) fail("duplicate word " + key);
  if (!/\*[^*]+\*/.test(p[5])) fail("example has no *form*: " + key);
  words[key] = { word: p[0], syn: p[4].split(","), ex: p[5] };
});
console.log("words:", Object.keys(words).length);
const seen = {};
WS_STORIES.forEach((s) => {
  const keys = s.words.split(/\s+/);
  if (keys.length !== 10) fail(`${s.id} has ${keys.length} words`);
  keys.forEach((k) => {
    if (!words[k]) fail(`${s.id}: unknown word ${k}`);
    if (s.kind === "core") seen[k] = (seen[k] || 0) + 1;
  });
  const marked = [...s.en.matchAll(/\{([^}|]+)(?:\|([^}]+))?\}/g)].map((m) => m[1].toLowerCase());
  keys.forEach((k) => { if (!marked.includes(k)) fail(`${s.id}: word not marked in story: ${k}`); });
  marked.forEach((k) => { if (!keys.includes(k)) fail(`${s.id}: marked word not in list: ${k}`); });
  const n = s.en.replace(/\{([^}|]+)(?:\|([^}]+))?\}/g, (m, a, b) => b || a).split(/\s+/).length;
  console.log(`${s.id.padEnd(4)} ${s.genre.padEnd(10)} ${String(n).padStart(3)} words  ${s.title}`);
});
Object.keys(words).forEach((k) => { if (seen[k] !== 1) fail(`word ${k} is in ${seen[k] || 0} core stories`); });
WS_ORDER.forEach((id) => { if (!WS_STORIES.find((s) => s.id === id)) fail("order has unknown story " + id); });
console.log(bad ? `${bad} problem(s)` : "all good");
process.exit(bad ? 1 : 0);
