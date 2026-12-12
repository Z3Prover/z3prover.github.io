/* Canonical content: stage, search, reading view and speaker notes share these records. */
window.Z3Lecture = {
  title: "Inside Z3",
  bands: {
    search: ["Search for a model", "Lectures 1-2 / From symbolic questions to conflict-driven learning", "search"],
    theories: ["Give symbols meaning", "Lectures 3-5 / Equality, data structures and arithmetic", "theories"],
    programming: ["Program the solver", "Lecture 6 / State, models, explanations and tactics", "programming"],
    cooperation: ["Make solvers cooperate", "Lectures 7-8 / Shared equalities, instantiation and reachability", "cooperation"],
    frontiers: ["Beyond satisfiability", "Lectures 9-10 / Objectives, co-engines and solver development", "frontiers"]
  },
  sources: {
    intro: ["Lecture 1 / Introducing SMT", "../lecture1-z3intro.pptx"],
    search: ["Lecture 2 / SMT solving", "../lecture2-smt-solving.pdf"],
    theories: ["Lectures 3-4 / Theory solvers", "../lecture3-theories.pdf"],
    arithmetic: ["Lectures 4-5 / Arithmetic", "../lecture4-arithmetic.html"],
    programming: ["Lecture 6 / Programming Z3", "../lecture6-programming-z3.html"],
    combining: ["Lecture 7 / Combination", "../lecture7-combining.html"],
    quantifiers: ["Lecture 8 / Quantifiers", "../lecture8-quantifiers.html"],
    optimization: ["Lecture 9 / Optimization", "../SCSS-2014.pdf"],
    topics: ["Lecture 10 / Topics", "../lecture10-topics.html"],
    overview: ["Original lecture overview", "../lectures.html"]
  },
  slides: [
    {
      id: "inside-z3", group: "intro", kind: "title",
      title: "Inside Z3",
      summary: "From symbolic constraints to cooperating solvers.",
      kicker: "TU Wien / Guest lectures / October 2025",
      text: "An interactive companion to Nikolaj Bjorner's lecture material, enriched by Z3 Internals and Programming Z3.",
      sources: ["overview", "i:intro", "p:intro"],
      notes: "What: Introduce the route from using an SMT solver to understanding its internals. Why: Better mental models improve encodings and interpretation of results. When: Use this deck alongside, not in place of, the full lecture notes. The papers span different system snapshots; examples explain principles, not a complete current implementation."
    },
    {
      id: "lecture-map", group: "intro", kind: "map",
      title: "Ten lectures. One solver story.",
      summary: "Start with a model, follow the search, then build your own solver-facing application.",
      sources: ["overview"],
      notes: "What: Each tile jumps to the corresponding lecture topic. Why: The course is both an algorithms course and a programming course. When: Return here to choose a shorter route; G opens Cracktro's full slide map."
    },
    {
      id: "symbolic-questions", group: "search",
      title: "Ask for a witness, not a search script.",
      summary: "SMT asks whether a formula has a model in the chosen background theories.",
      cards: [
        ["Encode", "Represent program inputs, states and requirements as symbolic terms."],
        ["Constrain", "Combine Boolean structure with arithmetic, functions, arrays and other theories."],
        ["Interpret", "A model is a witness; an unsatisfiability result rules out every witness to this encoding."]
      ],
      code: "x, y = Ints('x y')\ns = Solver()\ns.add(x >= 2, y >= 1, x + y <= 5)\nprint(s.check())                 # sat",
      callout: "To prove a property, ask whether its negation has a counterexample.",
      sources: ["intro", "p:logical-interface"],
      notes: "What: Separate the problem from a hand-written search strategy. Why: The background theory determines the meaning of symbols. When: Verification queries usually conjoin a program encoding with the negation of the desired property. All Python examples assume `from z3 import *`."
    },
    {
      id: "model-lab", group: "search", kind: "models",
      title: "Move a bound. Watch the models disappear.",
      summary: "A tiny finite-domain model explorer makes satisfiability concrete.",
      callout: "Illustrative enumeration, not a Z3 instance: integers x, y in 0..6; x >= 2; y >= 1; x + y <= budget.",
      sources: ["intro", "p:models"],
      notes: "What: Change the budget and count feasible integer points. Why: A satisfying model is one point, not the whole solution set. When: Predict the first satisfiable budget before moving the slider. This widget exhaustively enumerates the displayed finite domain and makes no claim to implement general SMT."
    },
    {
      id: "cdcl-loop", group: "search",
      title: "Let Boolean search propose. Let theories object.",
      summary: "CDCL(T) alternates decisions, propagation, theory checks and conflict learning.",
      flow: [
        ["Decide", "Choose a Boolean literal."],
        ["Propagate", "Follow clause and theory consequences."],
        ["Check", "Can the theory literals hold together?"],
        ["Learn", "Explain a conflict, backjump, keep the lemma."]
      ],
      callout: "A complete, consistent assignment must also support a theory model. No conflict so far is not yet a model.",
      sources: ["search", "i:cdcl-t", "p:smt-core"],
      notes: "What: Walk the four-stage loop with Right. Why: Theory solvers are explanation-producing participants, not only final validators. When: Distinguish Boolean propagation from theory propagation. A learned clause excludes a reason for failure, rather than only one full assignment."
    },
    {
      id: "learn-a-conflict", group: "search", kind: "trace",
      title: "A theory conflict becomes a reusable clause.",
      summary: "Arithmetic can refute a Boolean-consistent branch and explain exactly why.",
      trace: [
        ["The abstraction", "A := x <= 1      B := x >= 3\nBoolean formula: A or B"],
        ["A bad branch", "Decide A = true and B = true.\nThe Boolean formula is satisfied."],
        ["The theory conflict", "x <= 1 and x >= 3 cannot both hold.\nArithmetic explains the conflict using A and B."],
        ["The learned clause", "Learn: not A or not B.\nBacktrack; A = true, B = false permits x = 0."]
      ],
      callout: "This is an explanatory trace, not a recording of Z3's heuristic decisions.",
      sources: ["search", "i:theory-lemmas-axioms-and-propagations"],
      notes: "What: The theory-valid clause not A or not B cuts off the bad branch. Why: A theory explanation becomes useful Boolean information. When: Ask whether the original formula was unsatisfiable. It was not: either disjunct can be satisfied alone."
    },
    {
      id: "search-beyond-cdcl", group: "search",
      title: "Not every problem wants the same search.",
      summary: "CDCL(T), PDR and Horn reasoning organize different kinds of evidence.",
      cards: [
        ["CDCL(T)", "Search for a model of a formula; learn clauses from conflicts."],
        ["PDR / IC3", "Block bad states and generalize blocking facts toward an inductive invariant."],
        ["Horn reasoning", "Express reachable states as predicates; use engines such as SPACER to solve constrained Horn clauses."]
      ],
      callout: "A solver's architecture should match the question: one formula, reachability, or an invariant.",
      sources: ["search", "i:solver-cores", "p:horn-clause-solver"],
      notes: "What: Introduce the course's other search organizations before specializing to theories. Why: Safety over unbounded executions is not just one fixed-depth SAT query. When: Return to SPACER after quantifiers. Horn saturation in the lecture is a broader reasoning perspective; SPACER specifically builds on property-directed reachability."
    },
    {
      id: "congruence-closure", group: "theories", kind: "trace",
      title: "Equal arguments force equal applications.",
      summary: "Congruence closure extends equivalence classes with the congruence rule for functions.",
      trace: [
        ["Start with equalities", "a = b        b = c\nf(a) != f(c)"],
        ["Merge the arguments", "{ a, b, c } is one equivalence class.\nUnion-find tracks this partition."],
        ["Close under congruence", "a = c implies f(a) = f(c).\nFunction applications must merge too."],
        ["Explain the contradiction", "a = b, b = c, f(a) != f(c) is unsatisfiable.\nKeep justifications so the merge can be explained and undone."]
      ],
      callout: "Uninterpreted does not mean arbitrary on equal inputs: every function respects equality.",
      sources: ["theories", "i:equality-and-uninterpreted-functions", "p:euf--equality-and-uninterpreted-functions"],
      notes: "What: Merge terms and then their congruent parents. Why: Union-find alone misses function congruence. When: Explain that f(a) = f(b) does not generally imply a = b; uninterpreted functions need not be injective. Justifications and rollback connect this algorithm to CDCL(T)."
    },
    {
      id: "array-lab", group: "theories", kind: "arrays",
      title: "A store changes one address.",
      summary: "Read-over-write reduces an array access to an equality test on indices.",
      callout: "select(store(A, i, 9), j) = if i = j then 9 else select(A, j)",
      sources: ["theories", "i:reducible-theories", "p:arrays"],
      notes: "What: Select write and read indices on a finite visualization of read-over-write. Why: Array reasoning hinges on whether symbolic indices are equal. When: Stress that SMT arrays are total maps, not fixed-length buffers; the four visible cells are only an illustration. Extensionality additionally says distinct arrays differ at some index."
    },
    {
      id: "datatypes-and-sets", group: "theories",
      title: "Choose the structure you actually mean.",
      summary: "Datatypes, bit-vectors and finite sets impose different semantic commitments.",
      cards: [
        ["Algebraic datatypes", "Constructors are disjoint and injective; finite constructor values are acyclic. A finite list cannot equal its own tail."],
        ["Bit-vectors", "Fixed-width words use modular arithmetic. Signed and unsigned comparisons are different operations."],
        ["Finite sets", "Membership, union and cardinality need coordinated reasoning. A characteristic array alone does not enforce finiteness."]
      ],
      callout: "The lecture's finite-set solver development connects signatures, rewriting, axioms, theory solving and the API.",
      sources: ["theories", "overview", "p:algebraic-datatypes", "p:bit-vectors"],
      notes: "What: Show why a theory is more than convenient notation. Why: Changing the sort can change both models and decidability. When: Distinguish inductive datatypes from cyclic heap graphs, and mathematical integers from machine words. The finite-set development is a course theme, not a claim that arrays plus unconstrained cardinality already solve finite sets."
    },
    {
      id: "linear-arithmetic", group: "theories",
      title: "Linear arithmetic searches a feasible region.",
      summary: "A tableau plus bounds supports incremental feasibility checks, propagation and explanations.",
      code: "x >= 2\ny >= 1\nx + y <= 2\n\nAdd the first two bounds: x + y >= 3.\nTogether: 3 <= x + y <= 2. Contradiction.",
      cards: [
        ["Tableau", "Represent linear relationships using equalities and bounds."],
        ["Repair", "Pivot to repair a violated bound while preserving the equalities."],
        ["Explain", "Combine constraints to justify an implied bound or an arithmetic conflict."]
      ],
      callout: "Farkas-style combinations certify linear infeasibility; strict bounds require appropriate treatment.",
      sources: ["arithmetic", "i:arithmetic", "p:arithmetic"],
      notes: "What: Give an arithmetic conflict that can be checked by adding inequalities. Why: The theory explanation must survive backtracking and support learning. When: Use the full arithmetic lecture for tableau pivoting, bound propagation and the exact treatment of strict inequalities."
    },
    {
      id: "integers-are-not-reals", group: "theories",
      title: "A real solution can hide an integer conflict.",
      summary: "Integer arithmetic refines a real relaxation with integrality reasoning.",
      code: "x + y = 1\nx = y\n\nOver the reals:     x = y = 1/2   -> sat\nOver the integers:  2*x = 1       -> unsat",
      flow: [
        ["Relax", "Solve the linear constraints over rational values."],
        ["Inspect", "Does every integer variable have an integral value?"],
        ["Refine", "Use cuts, divisibility reasoning or a branch such as x <= 0 or x >= 1."]
      ],
      callout: "Rounding a fractional model is not a sound general procedure.",
      sources: ["arithmetic", "i:arithmetic"],
      notes: "What: Contrast LRA and LIA on the same pair of equations. Why: A feasible relaxation does not settle the integer problem. When: Derive the contradiction from parity, then relate it to the lecture's GCD tests, cuts and branching."
    },
    {
      id: "arithmetic-fragments", group: "theories",
      title: "The arithmetic fragment changes the game.",
      summary: "Exploit structure before reaching for the most general solver.",
      cards: [
        ["Difference constraints", "x - y <= c can be represented as weighted graph edges; a negative cycle witnesses inconsistency."],
        ["Polynomial reals", "NLSAT reasons using real algebraic geometry; quantifier-free polynomial real arithmetic is decidable."],
        ["Polynomial integers", "The unrestricted satisfiability problem is undecidable. Practical procedures target useful cases."]
      ],
      callout: "Linearization and interval propagation can help without turning every nonlinear problem into a complete linear one.",
      sources: ["arithmetic", "i:nlsat-mc-sat", "p:nlsat"],
      notes: "What: Separate difference arithmetic, nonlinear reals and nonlinear integers. Why: Syntax and domain determine which completeness claims are justified. When: Qualify polynomial: this statement does not promise complete support for arbitrary transcendental functions or all Z3 input constructs."
    },
    {
      id: "solver-protocol", group: "programming",
      title: "Treat check() as a three-way protocol.",
      summary: "sat gives a model, unsat rules one out, and unknown does neither.",
      code: "from z3 import *\nx = Int('x')\ns = Solver()\ns.add(x * x == 4)\nr = s.check()\nif r == sat:\n    print(s.model().eval(x))\nelif r == unsat:\n    print('No model')\nelse:\n    print(s.reason_unknown())",
      callout: "Models witness the asserted formula, not your unstated intentions.",
      sources: ["programming", "p:solver-interfacing", "p:models"],
      notes: "What: Branch on all three check results. Why: Timeouts and incomplete procedures must not be interpreted as proofs. When: Explain that there can be multiple valid models, and model completion can supply otherwise unspecified interpretations."
    },
    {
      id: "incremental-queries", group: "programming", kind: "trace",
      title: "Change the question. Keep the context.",
      summary: "Scopes and assumptions support related queries without rebuilding the entire encoding.",
      trace: [
        ["Base context", "x = Int('x')\ns = Solver()\ns.add(x >= 0)\nassert s.check() == sat"],
        ["A temporary branch", "s.push()\ns.add(x < 0)\nassert s.check() == unsat"],
        ["Restore the base", "s.pop()\nassert s.check() == sat"],
        ["An assumption query", "a = Bool('a')\ns.add(Implies(a, x < 0))\nassert s.check(a) == unsat\nassert s.check() == sat"]
      ],
      callout: "push/pop scopes assertions. Assumptions are supplied to an individual check.",
      sources: ["programming", "p:scopes", "p:assumptions", "i:incrementality"],
      notes: "What: Step through two styles of temporary query. Why: Application workflows often ask families of related questions. When: Warn that an arbitrary pop does not erase the base, and assumption literals do not assert themselves permanently. Performance depends on the selected engine and preprocessing."
    },
    {
      id: "cores-and-models", group: "programming",
      title: "Ask for an explanation you can act on.",
      summary: "Models and unsatisfiable cores answer complementary debugging questions.",
      code: "x = Int('x')\ns = Solver()\ns.assert_and_track(x >= 2, 'lower')\ns.assert_and_track(x <= 1, 'upper')\ns.assert_and_track(x != 100, 'irrelevant')\nassert s.check() == unsat\nprint(s.unsat_core())  # lower and upper; order unspecified",
      cards: [
        ["Model", "Which interpretation makes the encoding true? Inspect relevant terms, not only printed declarations."],
        ["Unsat core", "Which tracked requirements are already inconsistent? A core is not automatically minimum or subset-minimal."]
      ],
      callout: "An unsat core is a conflicting subset, not a full proof certificate.",
      sources: ["programming", "p:cores", "i:certificates-and-unsatisfiable-cores"],
      notes: "What: Give constraints stable application-level labels. Why: This turns a solver result into a useful requirements diagnostic. When: Mention that untracked base assertions remain part of the context. Core minimization is a separate task, and smallest cardinality differs from subset minimality."
    },
    {
      id: "tactics-and-enumeration", group: "programming",
      title: "Compose transformations. Preserve the answer.",
      summary: "Tactics transform goals; enumeration blocks selected observable values.",
      code: "x, y = Ints('x y')\ns = Solver()\ns.add(x >= 0, x <= 1, y >= 0, y <= 1)\nwhile s.check() == sat:\n    m = s.model()\n    print(m.eval(x), m.eval(y))\n    s.add(Or(x != m.eval(x), y != m.eval(y)))",
      cards: [
        ["Tactics", "Then('simplify', 'solve-eqs', 'smt') composes preprocessing and solving; model converters reconstruct eliminated information."],
        ["Projection", "Block the terms you care about. This finite example enumerates four (x, y) pairs; unbounded domains need not terminate."]
      ],
      sources: ["programming", "p:blocking-evaluations", "p:tactics", "i:model-converters"],
      notes: "What: Program a loop around the solver rather than treating it as one function call. Why: Model enumeration and custom search are application protocols. When: The example intentionally uses a finite domain. The full lecture also covers ranges and user propagators."
    },
    {
      id: "shared-equalities", group: "cooperation", kind: "trace",
      title: "Separate theories must agree on shared values.",
      summary: "Arithmetic and uninterpreted functions can be locally consistent but jointly inconsistent.",
      trace: [
        ["One mixed formula", "x <= y        y <= x        f(x) != f(y)"],
        ["Arithmetic speaks", "The inequalities force x = y.\nShare the equality with the equality engine."],
        ["Congruence responds", "x = y forces f(x) = f(y).\nThis contradicts f(x) != f(y)."],
        ["A combined explanation", "The original three constraints are jointly unsatisfiable.\nThe solvers need a common equality arrangement."]
      ],
      callout: "Classical Nelson-Oppen assumes disjoint non-equality signatures and stably infinite theories; it is not a blanket theorem for arbitrary combinations.",
      sources: ["combining", "i:mbtc", "p:smt-core"],
      notes: "What: Follow information across the arithmetic and EUF boundary. Why: Checking each purified part alone is insufficient. When: Explain purification and shared variables. Non-convex combinations may need equality case splits, and finite domains need additional care."
    },
    {
      id: "model-based-combination", group: "cooperation",
      title: "Use candidate models to guide cooperation.",
      summary: "Model-based combination proposes equalities suggested by local models, then checks them.",
      flow: [
        ["Build", "Theory solvers construct candidate interpretations."],
        ["Compare", "Inspect equalities among shared terms in those models."],
        ["Reconcile", "Propagate or case-split on equalities and explain disagreements."],
        ["Repeat", "Accept only when the combined constraints admit a common model."]
      ],
      callout: "Equality in one candidate model is a proposal, not necessarily a logical consequence of the theory constraints.",
      sources: ["combining", "i:mbtc"],
      notes: "What: Contrast entailed equalities with model-suggested equalities. Why: The second can guide search without being valid as an unconditional propagation. When: Use the original theory-combination lecture for convexity, stable infiniteness and refined combinations."
    },
    {
      id: "e-matching", group: "cooperation", kind: "trace",
      title: "Instantiate where the ground terms point.",
      summary: "E-matching finds trigger matches modulo the current equality information.",
      trace: [
        ["A quantified axiom", "For all x: f(x) = x\nChoose trigger f(x)."],
        ["A ground observation", "f(a) != a\nThe term f(a) matches the trigger with x := a."],
        ["Generate an instance", "f(a) = a\nThe instance conflicts with the ground observation."],
        ["Matching modulo equality", "If a = b, a trigger f(x) can match via\nthe equality information linking f(a) and f(b)."]
      ],
      callout: "Triggers control instance generation; a missing match is not a proof of satisfiability.",
      sources: ["quantifiers", "i:e-matching-mourab07", "p:smt-core"],
      notes: "What: Turn a universal formula into a needed ground instance. Why: Naively instantiating every term is impossible. When: Discuss matching loops and sensitivity to trigger choices. Matching uses the e-graph's equality state, not just string matching."
    },
    {
      id: "mbqi-and-qsat", group: "cooperation",
      title: "Challenge the model, not just the syntax.",
      summary: "MBQI searches for counterexamples to quantified claims in a candidate model.",
      flow: [
        ["Candidate", "Solve the current ground constraints."],
        ["Challenge", "Does the candidate violate a universal formula?"],
        ["Refine", "Add useful instances suggested by a counterexample."]
      ],
      cards: [
        ["MBQI", "Model-based quantifier instantiation complements E-matching and is complete on particular fragments."],
        ["QSAT", "Quantifier reasoning can also use projection and strategies in supported theories."]
      ],
      callout: "General quantified SMT is not decided by a universal instantiation recipe.",
      sources: ["quantifiers", "i:quantifiers", "i:qsat", "p:qsat"],
      notes: "What: Compare syntax-driven instantiation with model-driven refinement. Why: A candidate that satisfies ground instances may still violate a universal quantifier. When: Avoid implying that absence of a found counterexample always certifies the model; completeness depends on the fragment and procedure."
    },
    {
      id: "horn-invariants", group: "cooperation",
      title: "An invariant summarizes infinitely many steps.",
      summary: "Constrained Horn clauses describe reachability; inductive invariants can prove safety.",
      code: "Init:    Reach(0)\nStep:    Reach(x) and x < 10  -> Reach(x + 1)\nBad:     Reach(x) and x > 10  -> false\n\nCandidate interpretation:\n         Reach(x) := 0 <= x and x <= 10",
      cards: [
        ["Initiation", "0 satisfies the candidate."],
        ["Consecution", "A state in 0..10 with x < 10 moves to another state in 0..10."],
        ["Safety", "No state in the candidate satisfies x > 10."]
      ],
      callout: "SPACER generalizes blocked counterexamples to help discover such invariants.",
      sources: ["quantifiers", "i:spacer", "p:horn-clause-solver"],
      notes: "What: Check all three invariant obligations over integers. Why: An inductive overapproximation can prove unbounded safety. When: Connect back to PDR in Lecture 2 and contrast with bounded model checking, which fixes a trace depth."
    },
    {
      id: "optimization-lab", group: "frontiers", kind: "optimization",
      title: "Best depends on how objectives combine.",
      summary: "Lexicographic, independent and Pareto objectives answer different questions.",
      callout: "Illustrative finite enumeration: x, y are integers in 0..6, x + y <= budget; maximize both coordinates.",
      sources: ["optimization", "p:optimization", "p:multiple-objectives"],
      notes: "What: Change budget and objective priority. Why: Two objectives need a combination semantics. When: Lex maximizes x first, then y at the best x. Box reports independent maxima; they need not coexist. Pareto keeps all nondominated points. The widget is exhaustive on its displayed finite domain, not a live Optimize instance."
    },
    {
      id: "maxsat-and-soft-constraints", group: "frontiers",
      title: "A soft constraint is a preference, not a promise.",
      summary: "MaxSAT and optimization preserve hard constraints while trading off objectives.",
      code: "x = Int('x')\no = Optimize()\no.add(x >= 0, x <= 5)\no.add_soft(x <= 2, weight='3')\no.add_soft(x >= 4, weight='1')\nassert o.check() == sat\nprint(o.model().eval(x))  # one of 0, 1, 2",
      cards: [
        ["Hard", "Every returned feasible model must satisfy the hard assertions."],
        ["Soft", "These preferences conflict. Satisfying the weight-3 preference is better than satisfying only the weight-1 preference."]
      ],
      callout: "An unsat core can guide MaxSAT search, but finding a core does not itself solve the optimization problem.",
      sources: ["optimization", "p:maxsat"],
      notes: "What: Explain the difference between feasibility and preference. Why: Modeling a wish as a hard assertion can make the whole problem infeasible. When: The two soft constraints share the default objective group; grouping or multiple-objective priorities changes the semantics."
    },
    {
      id: "co-engines", group: "frontiers",
      title: "Different engines expose different structure.",
      summary: "Local search, NLSAT, MCSAT and saturation extend the solver designer's toolbox.",
      cards: [
        ["Local search", "Repair a candidate assignment using values, invertibility or gradients. Success may supply a witness; failure is not an unsat proof."],
        ["NLSAT / MCSAT", "Use assignments and model-based explanations beyond a purely Boolean abstraction, especially for polynomial arithmetic."],
        ["Equality saturation", "Accumulate equalities and rewrite consequences; theory-aware reasoning enriches the equivalence classes."]
      ],
      callout: "These are complementary reasoning strategies, not interchangeable completeness guarantees.",
      sources: ["topics", "i:solver-cores", "i:nlsat-mc-sat"],
      notes: "What: Connect the Lecture 10 topics to earlier solver architecture. Why: No one representation is ideal for all constraints. When: Separate the lecture overview's broad co-engine agenda from the detailed local-search, saturation and proof material in the topic slides."
    },
    {
      id: "proofs-and-preprocessing", group: "frontiers",
      title: "A fast answer still needs a trustworthy path.",
      summary: "Preprocessing, theory explanations and reconstruction must agree with the original query.",
      flow: [
        ["Transform", "Simplify and preprocess the asserted formula."],
        ["Search", "Use justified Boolean and theory inferences."],
        ["Reconstruct", "Recover models, proofs or cores for the original problem."]
      ],
      cards: [
        ["Incrementality", "A transformation safe for one query must respect later assertions and scopes."],
        ["Certificates", "Track justifications across theory lemmas and rewrites so results can be inspected or checked."]
      ],
      sources: ["topics", "i:certificates", "i:tactics", "i:incrementality"],
      notes: "What: The solver pipeline must preserve meaning and support reconstruction. Why: Eliminating a variable does not remove the application's need to interpret it. When: Use the incremental pre/in-processing supplement for replay and the topic lecture for proof formats and theory inference justifications."
    },
    {
      id: "build-a-theory", group: "frontiers",
      title: "Build a theory from its contract outward.",
      summary: "The course's finite-set development ties the entire solver stack together.",
      flow: [
        ["Define", "Signature, sorts, membership, operations and intended models."],
        ["Simplify", "Rewrites, preprocessing and required axiom schemas."],
        ["Solve", "Propagation, conflicts, explanations and combination."],
        ["Expose", "Incremental API behavior, quantifiers and useful diagnostics."]
      ],
      callout: "Project question: which semantic invariant must each layer preserve?",
      sources: ["overview", "i:data-structure-and-algorithm-internals", "p:all-smt-with-user-propagators"],
      notes: "What: Close the loop from user-visible operators to internal obligations. Why: A new syntax form alone is not a new complete solver. When: Point students to the existing project ideas; choose a bounded implementation or experiment with a crisp correctness claim."
    },
    {
      id: "reading-and-projects", group: "finale", kind: "reading",
      title: "Use the API. Understand the engine.",
      summary: "Choose a faithful encoding, ask the right query, and interpret the evidence.",
      cards: [
        ["Z3 Internals", "Follow solver cores, data structures, theory combination, quantifiers and certificates."],
        ["Programming Z3", "Work through logical interfaces, incremental queries, models, cores, tactics and optimization."],
        ["Original course", "Return to full lecture notes, supplements and the project ideas for deeper derivations."]
      ],
      sources: ["i:intro", "p:intro", "overview"],
      notes: "What: End with the two complementary reading paths. Why: Understanding internals and programming the API reinforce each other. When: This deck is a conceptual companion, not a slide-for-slide replacement. Original source documents remain authoritative for detailed derivations."
    }
  ]
};
