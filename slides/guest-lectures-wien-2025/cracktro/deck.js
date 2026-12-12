(() => {
  "use strict";
  const content = window.Z3Lecture;
  const colors = {
    intro: "#83d8ff", search: "#83d8ff", theories: "#8de3ba",
    programming: "#ffdc80", cooperation: "#c7b1ff", frontiers: "#ffb18e", finale: "#83d8ff"
  };
  const lectureMap = [
    ["01", "Introduction to SMT", "symbolic-questions"],
    ["02", "Search: CDCL(T), PDR, Horn", "cdcl-loop"],
    ["03", "Equality and theory solvers", "congruence-closure"],
    ["04", "Arrays, datatypes and arithmetic", "array-lab"],
    ["05", "Arithmetic: real and integer", "linear-arithmetic"],
    ["06", "Programming Z3", "solver-protocol"],
    ["07", "Combining theory solvers", "shared-equalities"],
    ["08", "Quantifiers and Horn clauses", "e-matching"],
    ["09", "Optimization modulo theories", "optimization-lab"],
    ["10", "Co-engines, saturation and proofs", "co-engines"]
  ];
  const source = key => {
    if (content.sources[key]) return content.sources[key];
    const [paper, section] = key.split(":");
    const internals = paper === "i";
    return [
      internals ? "Z3 Internals" : "Programming Z3",
      `../../../papers/${internals ? "z3internals" : "programmingz3"}.html#sec-${section}`
    ];
  };
  const sound = CracktroDeck.synth({
    muted: true,
    music: {
      lecture: [
        { voice: "bell", note: [60, 67, 72, 76], every: 0.13, vol: 0.025 },
        { voice: "pad", note: [48, 55, 60], dur: 2.5, vol: 0.015 }
      ]
    }
  });
  const themes = Object.fromEntries(Object.entries(colors).map(([group, accent]) => [group, {
    base: [8, 15, 28], pal: ["#102b44", "#111f38", "#15283e", "#101d30"],
    grid: [131, 216, 255, 0.025, 0.045], ang: 0, cell: 48,
    accent: [accent, accent, "#eef4ff", "#29405b"], prog: [0, 2, 4, 7],
    music: "lecture", glow: 0.45, drift: 0.2
  }]));

  CracktroDeck.create({
    width: 1920, height: 1080, scheme: "dark", themes, sound,
    bands: content.bands,
    solo: { intro: "Inside Z3", finale: "Read and build" },
    last: "finale",
    type: {
      sans: '"Mona Sans", "Segoe UI", sans-serif',
      mono: '"Monaspace Neon", Consolas, monospace',
      faces: [
        { family: "Mona Sans", src: 'url("./fonts/MonaSansVF.woff2") format("woff2")', weight: "200 900" },
        { family: "Monaspace Neon", src: 'url("./fonts/MonaspaceNeonVF.woff") format("woff")', weight: "200 800" }
      ]
    },
    skins: {
      midnight: { title: "Midnight", summary: "A quiet blue canvas for the lecture room." },
      terminal: {
        title: "Terminal", summary: "Monospace titles and a still, minimal background.",
        dark: { pattern: "lines", cell: 24, drift: 0, glow: 0.15 },
        type: { display: "var(--mono)" }
      },
      projector: {
        title: "Projector", summary: "No pattern or moving background.",
        dark: { pattern: "none", glow: 0, drift: 0 },
        sound: { music: false }
      }
    },
    tours: {
      overview: {
        title: "The short route", summary: "Eight stops from models to optimization.",
        slides: ["inside-z3", "model-lab", "learn-a-conflict", "congruence-closure",
          "solver-protocol", "shared-equalities", "optimization-lab", "reading-and-projects"]
      },
      programming: {
        title: "Programming Z3", summary: "A model-first route through the API.",
        slides: ["symbolic-questions", "model-lab", "solver-protocol", "incremental-queries",
          "cores-and-models", "tactics-and-enumeration", "optimization-lab", "maxsat-and-soft-constraints"]
      }
    },
    slides: ({ h, s, reveal }) => {
      const card = ([title, text], attrs = {}) => h("div", { class: "z3-card", ...attrs },
        h("h3", {}, title), h("p", {}, text));
      const block = text => h("pre", { class: "z3-code" }, h("code", {}, text));
      const button = (label, action) => {
        const el = h("button", { type: "button" }, label);
        el.addEventListener("click", action);
        return el;
      };
      const select = (label, entries) => {
        const input = h("select", { "aria-label": label },
          ...entries.map(([value, name]) => h("option", { value }, name)));
        return [h("label", {}, label, input), input];
      };
      const result = () => h("p", { class: "z3-result", role: "status", "aria-live": "polite", "aria-atomic": "true" });
      const grid = () => {
        const dots = [];
        const plot = s("svg", {
          class: "z3-chart", viewBox: "0 0 430 405", role: "img", "aria-label": "Integer points in the square 0 to 6."
        });
        plot.append(s("path", { class: "axis", d: "M65 35V335H370" }));
        for (let n = 0; n <= 6; n++) {
          plot.append(s("text", { x: 65 + n * 43, y: 367, "text-anchor": "middle" }, String(n)));
          plot.append(s("text", { x: 42, y: 342 - n * 43, "text-anchor": "middle" }, String(n)));
        }
        plot.append(s("text", { x: 390, y: 342 }, "x"), s("text", { x: 57, y: 20 }, "y"));
        for (let x = 0; x <= 6; x++) {
          for (let y = 0; y <= 6; y++) {
            const el = s("circle", { class: "point", cx: 65 + x * 43, cy: 335 - y * 43, r: 8 });
            el.append(s("title", {}, `(${x}, ${y})`));
            plot.append(el);
            dots.push({ x, y, el });
          }
        }
        return { plot, dots };
      };
      const budgetControl = (max, initial) => {
        const value = h("output", {}, String(initial));
        const input = h("input", { type: "range", min: 0, max, step: 1, value: initial, "aria-label": "Budget" });
        return { el: h("label", {}, "Budget", input, value), input, value };
      };
      const models = () => {
        const { plot, dots } = grid();
        const budget = budgetControl(10, 5);
        const output = result();
        const update = () => {
          const b = Number(budget.input.value);
          budget.value.value = String(b);
          const feasible = dots.filter(p => p.x >= 2 && p.y >= 1 && p.x + p.y <= b);
          dots.forEach(p => p.el.setAttribute("class", feasible.includes(p) ? "point feasible" : "point"));
          output.textContent = feasible.length
            ? `sat / ${feasible.length} models\nOne witness: x = ${feasible[0].x}, y = ${feasible[0].y}`
            : "unsat / 0 models\nThe lower bounds require x + y >= 3.";
          plot.setAttribute("aria-label", `Budget ${b}. ${feasible.length} feasible integer points. ${output.textContent}`);
        };
        budget.input.addEventListener("input", update);
        update();
        return {
          el: h("div", { class: "z3-lab" },
            h("div", { class: "z3-lab-panel" }, budget.el, output,
              h("p", { class: "z3-legend" }, "Blue: satisfies every constraint. Gray: excluded."),
              button("Reset budget", () => { budget.input.value = "5"; update(); })),
            plot),
          reading: "On the finite grid 0..6, x >= 2 and y >= 1 require a budget of at least 3. Budget 5 has six models; budget 2 has none."
        };
      };
      const arrays = () => {
        const [writeLabel, write] = select("Write index i", [0, 1, 2, 3].map(n => [String(n), String(n)]));
        const [readLabel, read] = select("Read index j", [0, 1, 2, 3].map(n => [String(n), String(n)]));
        write.value = "1";
        const cells = [0, 1, 2, 3].map(() => h("div", { class: "z3-cell" }));
        const output = result();
        const update = () => {
          const i = Number(write.value), j = Number(read.value);
          const base = [2, 4, 6, 8], stored = base.map((v, k) => k === i ? 9 : v);
          cells.forEach((cell, k) => {
            cell.className = `z3-cell${k === i ? " written" : ""}${k === j ? " selected" : ""}`;
            cell.replaceChildren(h("small", {}, `index ${k}`), h("span", {}, String(stored[k])));
          });
          output.textContent = `i ${i === j ? "=" : "!="} j\nRead result: ${stored[j]}\n${i === j ? "Read the new value: 9." : `Read the original A[${j}]: ${base[j]}.`}`;
        };
        write.addEventListener("change", update);
        read.addEventListener("change", update);
        update();
        return {
          el: h("div", { class: "z3-lab" },
            h("div", { class: "z3-lab-panel" }, writeLabel, readLabel, output),
            h("div", { class: "z3-lab-panel" },
              h("p", {}, "A = [2, 4, 6, 8]; write value = 9"),
              h("div", { class: "z3-array-cells", role: "group", "aria-label": "Array after the store" }, ...cells),
              h("p", { class: "z3-legend" }, "Dashed border: written address. Blue fill: read address."),
              h("p", { class: "z3-legend" }, "Four visible cells illustrate total-map array semantics; they are not an array bound."))),
          reading: "If the read and write indices coincide, the result is 9; otherwise the original array value is preserved. Array extensionality says unequal arrays differ at some index."
        };
      };
      const optimization = () => {
        const { plot, dots } = grid();
        const budget = budgetControl(12, 6);
        const [modeLabel, mode] = select("Objective mode", [
          ["lex", "Lexicographic (x, then y)"], ["box", "Box (independent maxima)"], ["pareto", "Pareto frontier"]
        ]);
        const output = result();
        const update = () => {
          const b = Number(budget.input.value), kind = mode.value;
          budget.value.value = String(b);
          const feasible = dots.filter(p => p.x + p.y <= b);
          const maxX = Math.max(...feasible.map(p => p.x));
          const maxY = Math.max(...feasible.map(p => p.y));
          const lexY = Math.max(...feasible.filter(p => p.x === maxX).map(p => p.y));
          const frontier = feasible.filter(p => !feasible.some(q =>
            q.x >= p.x && q.y >= p.y && (q.x > p.x || q.y > p.y)));
          const chosen = kind === "pareto" ? frontier : feasible.filter(p =>
            kind === "lex" ? p.x === maxX && p.y === lexY : p.x === maxX || p.y === maxY);
          dots.forEach(p => p.el.setAttribute("class", chosen.includes(p)
            ? `point ${kind === "pareto" ? "front" : "best"}` : feasible.includes(p) ? "point feasible" : "point"));
          if (kind === "lex") output.textContent = `Best x first: ${maxX}\nThen best y: ${lexY}\nJoint optimum: (${maxX}, ${lexY})`;
          if (kind === "box") output.textContent = `max x = ${maxX}; max y = ${maxY}\nJoint point (${maxX}, ${maxY}):\n${maxX + maxY <= b ? "feasible" : "infeasible; maxima are independent"}`;
          if (kind === "pareto") output.textContent = `${frontier.length} nondominated ${frontier.length === 1 ? "point" : "points"}\n${frontier.map(p => `(${p.x},${p.y})`).join(" ")}`;
          plot.setAttribute("aria-label", `${kind} objectives, budget ${b}. ${output.textContent}`);
        };
        budget.input.addEventListener("input", update);
        mode.addEventListener("change", update);
        update();
        return {
          el: h("div", { class: "z3-lab" },
            h("div", { class: "z3-lab-panel" }, budget.el, modeLabel, output,
              h("p", { class: "z3-legend" }, "Blue: feasible. Gold: lex optimum or independent maximizers. Purple: Pareto frontier.")),
            plot),
          reading: "At budget 6, lexicographic maximization of x then y gives (6,0). Box gives max x = 6 and max y = 6 independently; (6,6) is infeasible. The Pareto frontier consists of the seven points with x+y=6."
        };
      };
      const trace = d => {
        const labels = d.trace.map(([label], i) => h("div", { class: "z3-trace-label" }, `${i + 1}. ${label}`));
        const caption = h("p", { class: "z3-trace-caption" });
        const code = block("");
        const live = h("div", { "aria-live": "polite", "aria-atomic": "true" }, caption, code);
        let step = 0;
        const paint = n => {
          step = n;
          labels.forEach((label, i) => {
            label.classList.toggle("current", i === step);
            if (i === step) label.setAttribute("aria-current", "step");
            else label.removeAttribute("aria-current");
          });
          caption.textContent = `${step + 1} / ${d.trace.length} / ${d.trace[step][0]}`;
          code.firstChild.textContent = d.trace[step][1];
        };
        paint(0);
        return {
          el: h("div", { class: "z3-trace" }, h("div", { class: "z3-trace-nav" }, ...labels),
            h("div", { class: "z3-body" }, live,
              h("div", {},
                button("Previous step", () => { if (step > 0) paint(step - 1); }),
                " ",
                button("Next step", () => { if (step < d.trace.length - 1) paint(step + 1); })))),
          hooks: {
            enter: dir => paint(dir < 0 ? d.trace.length - 1 : 0),
            onNext: () => { if (step === d.trace.length - 1) return false; paint(step + 1); return true; },
            onPrev: () => { if (step === 0) return false; paint(step - 1); return true; },
            steps: () => [step, d.trace.length - 1],
            still: () => paint(d.trace.length - 1),
            describe: () => `${d.trace[step][0]}. ${d.trace[step][1]}`
          }
        };
      };
      return content.slides.map(d => {
        const kicker = h("p", { class: "z3-kicker" }, d.kicker || {
          search: "01-02 / Models and search", theories: "03-05 / Theory solvers",
          programming: "06 / Programming Z3", cooperation: "07-08 / Cooperation and quantifiers",
          frontiers: "09-10 / Optimization and frontiers", finale: "Keep exploring", intro: "The course"
        }[d.group]);
        const header = h("header", { class: "z3-body" }, kicker,
          h(d.kind === "title" ? "h1" : "h2", {}, d.title),
          h("p", { class: "z3-summary" }, d.summary));
        const body = h("div", { class: "z3-body" });
        const el = h("section", { class: `slide z3-slide${d.kind === "title" ? " z3-title" : ""}`, style: { "--accent": colors[d.group] } }, header, body);
        let hooks = {};
        let labReading = "";
        if (d.kind === "title") {
          body.append(h("p", { class: "z3-intro" }, d.text),
            h("p", { class: "z3-controls-help" }, "Right / Space: advance   G: map   /: search   N: notes"),
            h("p", { class: "z3-controls-help" }, "T: skin   Q: motion   M: opt-in sound   F: fullscreen"));
        } else if (d.kind === "map") {
          body.append(h("nav", { class: "z3-lecture-map", "aria-label": "Lecture topics" },
            ...lectureMap.map(([n, title, id]) => h("a", { href: `#${id}` }, h("span", {}, n), h("span", {}, title)))));
        } else if (d.kind === "trace") {
          const built = trace(d);
          body.append(built.el);
          hooks = built.hooks;
        } else if (["models", "arrays", "optimization"].includes(d.kind)) {
          const built = { models, arrays, optimization }[d.kind]();
          body.append(built.el);
          labReading = built.reading;
        } else {
          const cards = d.cards && h("div", { class: "z3-cards" }, ...d.cards.map(c => card(c)));
          if (d.code && cards) body.append(h("div", { class: "z3-columns" }, block(d.code), cards));
          else if (d.code) body.append(block(d.code));
          else if (cards && !d.flow) body.append(cards);
          if (d.flow) {
            const flow = h("div", { class: `z3-flow${d.flow.length === 3 ? " three" : ""}` },
              ...d.flow.map((c, i) => {
                const node = card(c, { "data-step": i + 1 });
                node.prepend(h("span", { class: "z3-number" }, String(i + 1).padStart(2, "0")));
                return node;
              }));
            body.append(flow);
            if (cards) body.append(cards);
            hooks = reveal(el, d.flow.length);
          }
          if (d.kind === "reading") {
            body.append(h("p", {}, h("a", { href: "../projects.md" }, "Project ideas"), " / ",
              h("a", { href: "../replay.html" }, "Incremental preprocessing"), " / ",
              h("a", { href: "../ranges.html" }, "Solving ranges")));
          }
        }
        if (d.callout) body.append(h("p", { class: "z3-callout" }, d.callout));
        const links = (d.sources || []).map(key => {
          const [name, href] = source(key);
          return h("a", { href, title: href.split("#")[1] || name, target: "_blank", rel: "noopener" }, name);
        });
        el.append(h("footer", { class: "z3-sources", "aria-label": "Sources" },
          ...links, h("a", { href: "../index.html", target: "_blank", rel: "noopener" }, "All original materials")));
        const blocks = [
          ...(d.code ? [{ type: "code", text: d.code }] : []),
          ...(d.cards || []).map(([title, text]) => ({ type: "text", text: `${title}: ${text}` })),
          ...(d.flow || []).map(([title, text]) => ({ type: "text", text: `${title}: ${text}` })),
          ...(d.trace || []).map(([title, text]) => ({ type: "code", text: `${title}\n${text}` })),
          ...(d.kind === "map" ? lectureMap.map(([n, title]) => ({ type: "text", text: `Lecture ${n}: ${title}` })) : []),
          ...[d.text, labReading, d.callout].filter(Boolean).map(text => ({ type: "text", text })),
          { type: "text", text: "Sources: " + (d.sources || []).map(key => {
            const [name, href] = source(key);
            return `${name}: ${new URL(href, location.href).href}`;
          }).join("\n") }
        ];
        return { id: d.id, group: d.group, el, notes: d.notes,
          reading: { summary: d.summary, blocks }, ...hooks };
      });
    }
  });
})();
