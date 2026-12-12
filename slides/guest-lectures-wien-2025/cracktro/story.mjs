import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { runInNewContext } from "node:vm";

const dir = dirname(fileURLToPath(import.meta.url));
const { values } = parseArgs({ options: { check: { type: "boolean" }, out: { type: "string" } } });
const source = readFileSync(join(dir, "content.js"), "utf8");
const context = { window: {} };
runInNewContext(source, context);
const content = context.window.Z3Lecture;
const metadata = join(dir, "slides.md");
let previous = "";
try { previous = readFileSync(metadata, "utf8").replace(/\r\n/g, "\n"); }
catch (error) { if (error.code !== "ENOENT") throw error; }
const ranks = new Map([...previous.matchAll(/^### [^\n]+ \{#([^}]+)\}\n([\s\S]*?)(?=^### |(?![\s\S]))/gm)]
  .map(([, id, body]) => [id, body.match(/^#### Rank\n[\s\S]*/m)?.[0].trim()]));
// A Rank is written only by Cracktro's rank.mjs; synchronization preserves it verbatim.
const ordered = [];
const groups = new Set();
for (const slide of content.slides) {
  if (!groups.has(slide.group)) {
    groups.add(slide.group);
    if (content.bands[slide.group]) ordered.push({ ...content.bands[slide.group], group: slide.group, kind: "header" });
  }
  ordered.push(slide);
}
const visualization = d => {
  if (["title", "header"].includes(d.kind)) return [`slide-type: ${d.kind}`];
  const [type, technique, composition, animation, intent, pattern] = ({
    map: ["guide", "map", "sequential", "none", "hierarchy", "journey"],
    comparison: ["concept", "table", "juxtaposed", "progressive-reveal", "comparison", "contrast"],
    derivation: ["diagram", "custom:annotated-derivation", "sequential", "progressive-reveal", "flow", "transformation"],
    models: ["data", "scatter-plot", "juxtaposed", "custom:interactive-filter", "spatial", "contrast"],
    arrays: ["diagram", "custom:address-cells", "juxtaposed", "custom:interactive-selection", "comparison", "contrast"],
    optimization: ["data", "scatter-plot", "juxtaposed", "custom:interactive-filter", "comparison, spatial", "contrast"],
    enumeration: ["code", "custom:tuple-grid", "juxtaposed", "staged-transition", "part-to-whole", "accumulation"],
    invariant: ["diagram", "network-graph", "juxtaposed", "progressive-reveal", "flow, spatial", "reveal"],
    weights: ["data", "bar-chart", "juxtaposed", "progressive-reveal", "ranking", "contrast"],
    protocol: ["code", "custom:result-branches", "juxtaposed", "progressive-reveal", "uncertainty", "contrast"],
    trace: d.id === "incremental-queries"
      ? ["code", "code-listing", "sequential", "staged-transition", "temporal", "transformation"]
      : ["diagram", "custom:symbolic-trace", "sequential", "staged-transition", "flow", "transformation"],
    reading: ["guide", "custom:action-ladder", "sequential", "progressive-reveal", "flow", "journey"]
  })[d.kind] || (d.flow ? ["diagram", "flow-diagram", "sequential", "progressive-reveal", "flow", "transformation"]
    : ["code", "code-listing", "juxtaposed", "progressive-reveal", "flow", "reveal"]);
  const fields = [`slide-type: ${type}`, `analytical-intent: ${intent}`, `narrative-pattern: ${pattern}`,
    `techniques: ${technique}`, `composition: ${composition}`, `animation: ${animation}`,
    "devices: annotation, highlight"];
  if (["model-based-combination", "e-matching", "mbqi-and-qsat"].includes(d.id)) {
    fields.push("continuity: Keep the symbolic trace board to compare forced equalities, candidate guesses, ground instances and model challenges.");
  }
  return fields;
};
const lines = [
  "# Inside Z3 / Story Rank", "",
  "Generated from content.js by story.mjs. Edit content and captions there, then synchronize;",
  "only the pinned Cracktro Story Rank tool writes Rank fields.", "",
  "Audience: TU Wien students familiar with programming and basic logic, learning SMT",
  "algorithms and the Z3 API. Assume no prior knowledge of solver implementation.",
  "Depth: explain one mechanism per example; distinguish illustrative teaching cases",
  "from executions or empirical measurements. No author-nominated calibration slides exist.", ""
];
for (const d of ordered) {
  const summary = d.kind === "header" ? `Band header (${d.group}): ${d.subtitle} ${d.question}` : d.summary;
  lines.push(`### ${d.title} {#${d.id}}`, "");
  if (/illustrative|synthetic|simulated/i.test(d.notes || "")) {
    lines.push("#### Notes", "", "illustrative", "");
  }
  lines.push("#### Summary", "", summary, "", "#### Keywords", "",
    [...new Set([d.group, d.kind || "mechanism", ...d.id.split("-")])].join(", "),
    "", "#### Captions", "", ...d.captions.map(text => `- ${text}`),
    "", "#### Reading", "", "deck", "", "#### Visualization", "", ...visualization(d), "");
  if (ranks.get(d.id)) lines.push(ranks.get(d.id), "");
}
const generated = lines.join("\n");
if (values.check) {
  if (generated !== previous) throw new Error("Slide metadata is stale. Run node story.mjs, then re-extract and rank changed slides.");
  console.log(`${ordered.length} slide headings, summaries and caption scripts match content.js.`);
} else {
  writeFileSync(metadata, generated);
  console.log(`Synchronized ${ordered.length} slides in ${metadata}; existing Rank fields preserved.`);
}
if (values.out) {
  const out = resolve(values.out);
  mkdirSync(out, { recursive: true });
  // Data-driven slides share their renderer. Include its hash in EVERY source block so
  // a CSS/helper/runtime change invalidates all dependent ranks, not only edited records.
  const shared = createHash("sha256").update(["deck.js", "styles.css", "runtime.js"]
    .map(name => readFileSync(join(dir, name), "utf8").replace(/\r\n/g, "\n")).join("\n")).digest("hex");
  writeFileSync(join(out, "source.js"), ordered.map(d =>
    `{\n  id: ${JSON.stringify(d.id)},\n  content: ${JSON.stringify(d)},\n  shared: ${JSON.stringify(shared)}\n}`).join("\n"));
  console.log(`Wrote normalized per-slide fingerprint input to ${join(out, "source.js")}.`);
}
