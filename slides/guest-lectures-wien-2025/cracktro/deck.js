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
    bands: Object.fromEntries(Object.entries(content.bands).map(([group, { captions, ...band }]) => [group, band])),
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
    captions: {
      scripts: Object.fromEntries([
        ...content.slides.map(d => [d.id, d.captions]),
        ...Object.values(content.bands).map(d => [d.id, d.captions])
      ])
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
        const context = d.states && h("p", { class: "z3-state" });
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
          if (context) context.textContent = d.states[step];
        };
        paint(0);
        return {
          el: h("div", { class: "z3-trace" }, h("div", { class: "z3-trace-nav" }, ...labels),
            h("div", { class: "z3-body" }, live,
              context,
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
      const enumeration = d => {
        const tuples = [[0, 0], [1, 0], [0, 1], [1, 1]];
        const cells = tuples.map(([x, y]) => h("div", { class: "z3-tuple" }, `(${x}, ${y})`));
        const status = result();
        const el = h("div", { class: "z3-columns" }, block(d.code),
          h("div", { class: "z3-body" },
            h("div", { class: "z3-tuples", role: "group", "aria-label": "Observable pairs (x,y)" }, ...cells), status));
        let step = 0;
        const paint = n => {
          step = n;
          cells.forEach((cell, i) => {
            cell.classList.toggle("blocked", i < step);
            cell.classList.toggle("witness", i === step);
            cell.setAttribute("aria-label", `(${tuples[i].join(", ")}): ${i < step ? "blocked" : i === step ? "current witness" : "remaining"}`);
          });
          status.textContent = step === 4 ? "All four pairs blocked.\nNext check: unsat." :
            `Witness: (${tuples[step].join(", ")})\n${4 - step} observable pairs remain.`;
        };
        paint(0);
        return { el, hooks: {
          enter: dir => paint(dir < 0 ? 4 : 0),
          onNext: () => { if (step === 4) return false; paint(step + 1); return true; },
          onPrev: () => { if (step === 0) return false; paint(step - 1); return true; },
          steps: () => [step, 4], still: () => paint(4), describe: () => status.textContent
        } };
      };
      const invariant = d => {
        const nodes = [];
        const labels = ["Initiation: Reach(0)", "Consecution: x < 10 permits x + 1", "Safety: x > 10 is outside the invariant"];
        const caption = h("p", { class: "z3-state" }, labels[0]);
        const plot = s("svg", { class: "z3-invariant", viewBox: "0 0 760 330", role: "img", "aria-label": labels.join(". ") });
        plot.append(s("rect", { x: 25, y: 70, width: 580, height: 145, rx: 24, class: "region" }));
        plot.append(s("text", { x: 40, y: 45 }, "Invariant: 0 <= x <= 10"));
        for (let x = 0; x <= 11; x++) {
          const cx = 50 + x * 53;
          if (x < 10) plot.append(s("path", { class: "transition", d: `M${cx + 16} 140h21m-7 -6l7 6-7 6` }));
          const node = s("circle", { cx, cy: 140, r: 16, class: x === 11 ? "bad-state" : "reachable-state" });
          nodes.push(node);
          plot.append(node, s("text", { x: cx, y: 184, "text-anchor": "middle" }, String(x)));
        }
        plot.append(s("text", { x: 40, y: 253 }, "At x = 10: the guard is false."));
        plot.append(s("text", { x: 620, y: 95 }, "Bad"));
        const el = h("div", { class: "z3-columns" }, block(d.code), h("div", { class: "z3-body" }, plot, caption));
        const hooks = reveal(el, 3, { onStep: step => {
          caption.textContent = labels[Math.max(0, step - 1)];
          nodes.forEach((node, i) => node.classList.toggle("emphasis", step === 1 ? i === 0 : step === 2 ? i <= 10 : i === 11));
        } });
        return { el, hooks };
      };
      const weights = d => {
        const plot = s("svg", { class: "z3-weight-chart", viewBox: "0 0 640 410", role: "img",
          "aria-label": "For x=0,1,2 the satisfied soft weight is 3; x=3 gives 0; x=4,5 give 1. All six values satisfy the hard bounds." });
        plot.append(s("text", { x: 30, y: 30 }, "Satisfied soft weight"));
        for (let n = 0; n <= 3; n++) plot.append(
          s("path", { class: "chart-grid", d: `M55 ${320 - n * 75}h555` }),
          s("text", { x: 26, y: 328 - n * 75 }, String(n)));
        [3, 3, 3, 0, 1, 1].forEach((value, x) => {
          plot.append(s("rect", { x: 75 + x * 88, y: 320 - value * 75, width: 52,
            height: value * 75, class: value === 3 ? "best-bar" : "other-bar", "data-step": x < 3 ? 2 : 1 }));
          plot.append(s("text", { x: 101 + x * 88, y: 360, "text-anchor": "middle" }, String(x)));
        });
        plot.append(s("text", { x: 608, y: 360 }, "x"));
        const el = h("div", { class: "z3-columns" }, block(d.code),
          h("div", { class: "z3-body" }, plot,
            h("p", { class: "z3-legend", "data-step": 1 }, "Hard bounds permit every displayed value."),
            h("p", { class: "z3-state", "data-step": 2 }, "x <= 2 earns weight 3; x >= 4 earns only 1.")));
        return { el, hooks: reveal(el, 2) };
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
        if (d.example) body.append(h("p", { class: "z3-example" }, `Illustrative / ${d.example}`));
        if (d.kind === "title") {
          body.append(h("p", { class: "z3-intro" }, d.text),
            h("div", { class: "z3-opening", "aria-label": "Illustrative witness and conflict" },
              h("div", {}, h("span", {}, "x >= 2, y >= 1, x + y <= 5"), h("strong", {}, "(2, 1) is a witness")),
              h("div", { "data-step": 1 }, h("span", {}, "Now require x + y <= 2"), h("strong", {}, "No witness: the bounds need 3"))),
            h("p", { class: "z3-controls-help" }, "Right / Space: advance   G: map   /: search   N: notes"),
            h("p", { class: "z3-controls-help" }, "T: skin   Q: motion   M: opt-in sound   F: fullscreen"));
          hooks = reveal(el, 1);
          labReading = "Illustrative opening: x >= 2, y >= 1, x+y <= 5 admits (2,1); tightening the budget to 2 contradicts x+y >= 3.";
        } else if (d.kind === "map") {
          body.append(h("nav", { class: "z3-lecture-map", "aria-label": "Lecture topics" },
            ...[
              ["Ask", ["01", "02"]], ["Interpret", ["03", "04", "05"]], ["Program", ["06"]],
              ["Combine", ["07", "08"]], ["Improve", ["09", "10"]]
            ].map(([label, ids], i) => h("div", { class: "z3-map-stage" },
              h("strong", {}, `${i + 1} / ${label}`),
              h("div", {}, ...lectureMap.filter(([n]) => ids.includes(n)).map(([n, title, id]) =>
                h("a", { href: `#${id}` }, h("span", {}, n), h("span", {}, title))))))));
        } else if (d.kind === "trace") {
          const built = trace(d);
          body.append(built.el);
          hooks = built.hooks;
        } else if (["models", "arrays", "optimization"].includes(d.kind)) {
          const built = { models, arrays, optimization }[d.kind]();
          body.append(built.el);
          labReading = built.reading;
        } else if (d.kind === "comparison") {
          const table = h("table", { class: "z3-comparison" },
            h("thead", {}, h("tr", {}, ...d.columns.map(label => h("th", { scope: "col" }, label)))),
            h("tbody", {}, ...d.rows.map((row, i) => h("tr", { "data-step": i + 1 },
              ...row.map((text, col) => h(col === 0 ? "th" : "td", col === 0 ? { scope: "row" } : {}, text))))));
          body.append(table);
          hooks = reveal(el, d.rows.length);
        } else if (d.kind === "derivation") {
          body.append(h("div", { class: "z3-derivation" },
            ...d.equations.map(([label, equation], i) => h("div", { "data-step": i + 1 },
              h("span", {}, label), h("strong", {}, equation)))));
          hooks = reveal(el, d.equations.length);
        } else if (["enumeration", "invariant", "weights"].includes(d.kind)) {
          const built = { enumeration, invariant, weights }[d.kind](d);
          body.append(built.el);
          hooks = built.hooks;
          labReading = {
            enumeration: "The illustrative order blocks (0,0), (1,0), (0,1), (1,1). Each clause excludes just that pair; after four blocks the finite domain has no models.",
            invariant: "The invariant includes states 0 through 10. State 0 initiates it; every enabled successor stays in it. The guard is false at 10, and bad state 11 lies outside.",
            weights: "For x=0,1,2 the satisfied soft weight is 3; x=3 earns 0; x=4,5 earn 1. All displayed values satisfy the hard bounds. Any of 0,1,2 is optimal."
          }[d.kind];
        } else {
          const staged = d.staged || d.kind === "protocol";
          const cards = d.cards && h("div", { class: `z3-cards${d.kind === "protocol" ? " z3-protocol" : ""}` },
            ...d.cards.map((c, i) => card(c, staged ? { "data-step": i + 1 } : {})));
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
            if (d.loop) body.append(h("figure", { class: "z3-return", "data-step": d.flow.length },
              s("svg", { viewBox: "0 0 1600 70", role: "img", "aria-label": "Learning feeds back to the next decision" },
                s("path", { d: "M1500 5V50H100V5M85 20L100 5l15 15" })),
              h("figcaption", {}, d.loop)));
            hooks = reveal(el, d.flow.length);
          }
          if (staged) hooks = reveal(el, d.cards.length);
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
          ...(d.rows || []).map(row => ({ type: "text", text: row.join(" / ") })),
          ...(d.equations || []).map(([label, equation]) => ({ type: "text", text: `${label}: ${equation}` })),
          ...(d.states || []).map(text => ({ type: "text", text })),
          ...(d.trace || []).map(([title, text]) => ({ type: "code", text: `${title}\n${text}` })),
          ...(d.kind === "map" ? lectureMap.map(([n, title]) => ({ type: "text", text: `Lecture ${n}: ${title}` })) : []),
          ...[d.text, d.example, labReading, d.loop, d.callout].filter(Boolean).map(text => ({ type: "text", text })),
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
