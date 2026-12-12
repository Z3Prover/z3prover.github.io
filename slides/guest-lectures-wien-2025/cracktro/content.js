/* Canonical content: stage, search, reading view and speaker notes share these records. */
window.Z3Lecture = {
  title: "Inside Z3",
  bands: {
    search: {
      id: "search", title: "Models turn questions into witnesses",
      subtitle: "Lectures 1-2 / A failed candidate can teach the search what to avoid.",
      question: "What if Boolean search proposes a branch that arithmetic cannot satisfy?",
      captions: ["How do we explore possibilities without starting over after every mistake?", "Extract a reason for failure, not just a failed attempt. That reason will rule out a whole family of future candidates."]
    },
    theories: {
      id: "theories", title: "The theory decides what a model means",
      subtitle: "Lectures 3-5 / Equality, arrays and arithmetic enforce different contracts.",
      question: "Can the same-looking expression change its answer when its sort changes?",
      captions: ["We know how to search. Who decides whether a candidate makes sense?", "Each background domain supplies its own obligations. The next examples turn familiar operations into precise contracts that can reject a candidate."]
    },
    programming: {
      id: "programming", title: "One encoding supports many questions",
      subtitle: "Lecture 6 / Preserve context, inspect results and ask a better next question.",
      question: "How do you turn a solver answer into an application protocol?",
      captions: ["What should an application do after receiving its first answer?", "Choose the next experiment. You might inspect a witness, isolate incompatible requirements, or temporarily strengthen the problem without discarding the base."]
    },
    cooperation: {
      id: "cooperation", title: "Local answers need a common model",
      subtitle: "Lectures 7-8 / Reconcile shared values and challenge universal claims.",
      question: "Why can two individually consistent views still fail together?",
      captions: ["Each specialist has accepted its own part. Are we done?", "Only if their interpretations can coexist. Shared values and universal obligations expose disagreements that no isolated check could settle."]
    },
    frontiers: {
      id: "frontiers", title: "A model is only the beginning",
      subtitle: "Lectures 9-10 / Prefer better witnesses and preserve the route back to the query.",
      question: "Which witness is best, and what makes the answer trustworthy?",
      captions: ["A feasible witness answers existence. What else can we ask?", "We can express preferences, change the reasoning engine, and demand a justified connection to the original problem. Those choices shape the solver we build."]
    }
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
      title: "Find a model. Explain why not.",
      summary: "Inside Z3 / From symbolic constraints to cooperating solvers.",
      kicker: "TU Wien / Guest lectures / October 2025",
      captions: ["What can one tiny set of requirements teach us about a large solver?", "Either we can exhibit values that work, or we can explain an incompatibility. Following that contrast will connect the public interface to the machinery underneath."],
      text: "An interactive companion to Nikolaj Bjorner's lecture material, enriched by Z3 Internals and Programming Z3.",
      sources: ["overview", "i:intro", "p:intro"],
      notes: "What: Introduce the route from using an SMT solver to understanding its internals. Why: Better mental models improve encodings and interpretation of results. When: Use this deck alongside, not in place of, the full lecture notes. The papers span different system snapshots; examples explain principles, not a complete current implementation."
    },
    {
      id: "lecture-map", group: "intro", kind: "map",
      title: "Follow a formula through the solver.",
      summary: "Ask, interpret, program, combine, improve: each stage answers the question left by the last.",
      captions: ["Do we need to memorize a catalogue of engines before doing anything useful?", "No. Follow a single question as it gains meaning, needs an explanation, crosses an interface, and acquires preferences. The lecture links let you explore each stop in depth."],
      sources: ["overview"],
      notes: "What: Each tile jumps to the corresponding lecture topic. Why: The course is both an algorithms course and a programming course. When: Return here to choose a shorter route; G opens Cracktro's full slide map."
    },
    {
      id: "symbolic-questions", group: "search",
      title: "Ask for a witness, not a search script.",
      summary: "SMT asks whether a formula has a model in the chosen background theories.",
      captions: ["Where does the search strategy go when we only write requirements?", "We hand over the exploration but keep responsibility for the meaning. The returned values witness exactly our assertions; a forgotten requirement remains forgotten."],
      example: "Worked example / Z3Py; snippets assume from z3 import *",
      staged: true,
      cards: [
        ["Name the unknowns", "x and y are mathematical integers, not concrete input values."],
        ["State the requirement", "x >= 2, y >= 1, and x + y <= 5 must hold together."],
        ["Read the witness", "x = 2, y = 1 satisfies every assertion. It is not the only answer."]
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
      captions: ["Predict the first budget at which any blue dot can survive.", "The mandatory contributions already total three. Lowering the budget past that boundary removes the final witness, rather than merely making one particular search attempt fail."],
      callout: "Illustrative enumeration, not a Z3 instance: integers x, y in 0..6; x >= 2; y >= 1; x + y <= budget.",
      sources: ["intro", "p:models"],
      notes: "What: Change the budget and count feasible integer points. Why: A satisfying model is one point, not the whole solution set. When: Predict the first satisfiable budget before moving the slider. This widget exhaustively enumerates the displayed finite domain and makes no claim to implement general SMT."
    },
    {
      id: "cdcl-loop", group: "search",
      title: "Let Boolean search propose. Let theories object.",
      summary: "CDCL(T) alternates decisions, propagation, theory checks and conflict learning.",
      captions: ["Does a rejected branch mean the whole formula has failed?", "Only that combination failed. Feed its explanation back into the Boolean layer and the next proposal starts with more knowledge."],
      example: "Schematic search loop / the return arrow carries a learned clause",
      loop: "Learned clause -> backjump -> another proposal",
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
      captions: ["The disjunction accepted the branch. Why is there still trouble?", "The meanings of its atoms disagree. Teaching that incompatibility to the Boolean layer preserves the good alternatives while excluding the bad combination."],
      example: "Worked example / illustrative branch, not a heuristic execution log",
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
      title: "Match the engine to the evidence you need.",
      summary: "A satisfying state and a proof about all reachable states require different search organizations.",
      kind: "comparison",
      captions: ["Suppose one state looks safe. Have we proved an entire execution safe?", "Not yet. A witness establishes existence, whereas an inductive summary must cover future transitions too. The shape of the desired evidence suggests the search organization."],
      columns: ["Question", "Reasoning form", "Useful evidence"],
      rows: [
        ["Can these constraints hold?", "CDCL(T) / one symbolic formula", "A model, or a conflict explanation"],
        ["Can a bad state be reached?", "PDR / IC3 / transition system", "A trace, or an inductive invariant"],
        ["Which predicate interpretation is safe?", "Constrained Horn clauses / SPACER", "A derivation, or a safe predicate model"]
      ],
      callout: "A solver's architecture should match the question: one formula, reachability, or an invariant.",
      sources: ["search", "i:solver-cores", "p:horn-clause-solver"],
      notes: "What: Introduce the course's other search organizations before specializing to theories. Why: Safety over unbounded executions is not just one fixed-depth SAT query. When: Return to SPACER after quantifiers. Horn saturation in the lecture is a broader reasoning perspective; SPACER specifically builds on property-directed reachability."
    },
    {
      id: "congruence-closure", group: "theories", kind: "trace",
      title: "Equal arguments force equal applications.",
      summary: "Congruence closure extends equivalence classes with the congruence rule for functions.",
      captions: ["Why is maintaining classes of equal variables not enough?", "Applications have parents. Once their arguments coincide, those parents must coincide too, and that extra merge exposes the contradiction."],
      example: "Worked example / equality classes and function congruence",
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
      captions: ["Will this update affect the address we are about to inspect?", "That depends on aliasing, not on how the addresses are spelled. Select the same position to observe the replacement; choose another to recover the old content."],
      example: "Illustrative array cells / a total map, not a four-element array bound",
      callout: "select(store(A, i, 9), j) = if i = j then 9 else select(A, j)",
      sources: ["theories", "i:reducible-theories", "p:arrays"],
      notes: "What: Select write and read indices on a finite visualization of read-over-write. Why: Array reasoning hinges on whether symbolic indices are equal. When: Stress that SMT arrays are total maps, not fixed-length buffers; the four visible cells are only an illustration. Extensionality additionally says distinct arrays differ at some index."
    },
    {
      id: "datatypes-and-sets", group: "theories",
      title: "A sort can change the answer.",
      summary: "Arithmetic overflow and cyclic values are semantic choices, not cosmetic syntax.",
      kind: "comparison",
      captions: ["Could an encoding be perfectly solved and still describe the wrong program?", "Yes. A domain choice can remove overflow or admit values the application never intended. These small contrasts reveal a modeling error before search even begins."],
      example: "Worked semantic contrasts / fixed-width addition is modulo 256",
      columns: ["Domain", "Expression", "Required meaning"],
      rows: [
        ["Mathematical integers", "255 + 1", "256 / no machine overflow"],
        ["8-bit words", "255 + 1", "0 / wrap modulo 256"],
        ["Finite constructor lists", "xs = cons(0, xs)", "unsat / no finite cyclic value"]
      ],
      callout: "The lecture's finite-set solver development connects signatures, rewriting, axioms, theory solving and the API.",
      sources: ["theories", "overview", "p:algebraic-datatypes", "p:bit-vectors"],
      notes: "What: Show why a theory is more than convenient notation. Why: Changing the sort can change both models and decidability. When: Distinguish inductive datatypes from cyclic heap graphs, and mathematical integers from machine words. The finite-set development is a course theme, not a claim that arrays plus unconstrained cardinality already solve finite sets."
    },
    {
      id: "linear-arithmetic", group: "theories",
      title: "Add two bounds to expose the contradiction.",
      summary: "An arithmetic explanation can be a checkable combination of the asserted inequalities.",
      kind: "derivation",
      captions: ["How can a numerical engine explain failure without exposing its whole search?", "Return a small combination of premises whose consequences are impossible. The audience can check the explanation just by adding the bounds."],
      example: "Worked linear certificate / all combination coefficients are 1",
      code: "x >= 2\ny >= 1\nx + y <= 2\n\nAdd the first two bounds: x + y >= 3.\nTogether: 3 <= x + y <= 2. Contradiction.",
      equations: [
        ["Premises", "x >= 2       y >= 1"],
        ["Add the lower bounds", "x + y >= 3"],
        ["Compare with the upper bound", "3 <= x + y <= 2   ->   false"]
      ],
      callout: "Farkas-style combinations certify linear infeasibility; strict bounds require appropriate treatment.",
      sources: ["arithmetic", "i:arithmetic", "p:arithmetic"],
      notes: "What: Give an arithmetic conflict that can be checked by adding inequalities. Why: The theory explanation must survive backtracking and support learning. When: Use the full arithmetic lecture for tableau pivoting, bound propagation and the exact treatment of strict inequalities."
    },
    {
      id: "integers-are-not-reals", group: "theories",
      title: "A real solution can hide an integer conflict.",
      summary: "Integer arithmetic refines a real relaxation with integrality reasoning.",
      captions: ["The relaxation found a perfectly good fractional witness. Why not round it?", "Either rounding direction breaks an equation. Both integer branches exclude the midpoint, so the feasible real point cannot rescue the integer problem."],
      example: "Worked example / real relaxation versus integer feasibility",
      code: "x + y = 1\nx = y\n\nOver the reals:     x = y = 1/2   -> sat\nOver the integers:  2*x = 1       -> unsat",
      flow: [
        ["Relax", "x = y = 1/2 satisfies both real equations."],
        ["Inspect", "An integer cannot take the only feasible real value."],
        ["Refine", "x <= 0 and x >= 1 each exclude x = 1/2. Neither branch repairs 2*x = 1."]
      ],
      callout: "Rounding a fractional model is not a sound general procedure.",
      sources: ["arithmetic", "i:arithmetic"],
      notes: "What: Contrast LRA and LIA on the same pair of equations. Why: A feasible relaxation does not settle the integer problem. When: Derive the contradiction from parity, then relate it to the lecture's GCD tests, cuts and branching."
    },
    {
      id: "arithmetic-fragments", group: "theories",
      title: "Exploit the fragment before general search.",
      summary: "The domain and allowed operations determine both useful structure and completeness limits.",
      kind: "comparison",
      captions: ["What changed when a seemingly small arithmetic feature became available?", "The mathematical problem changed, not just its cost. Recognizing a restricted fragment can unlock a specialized decision procedure; leaving it may also leave its guarantees."],
      example: "Schematic fragments / complexity claims concern the stated mathematical problems",
      columns: ["Fragment", "Structure to exploit", "Guarantee or limit"],
      rows: [
        ["Difference arithmetic", "x - y <= c / weighted edges", "A negative cycle certifies inconsistency."],
        ["Polynomial reals", "Polynomial constraints over R / NLSAT", "Quantifier-free satisfiability is decidable."],
        ["Polynomial integers", "Polynomial constraints over Z", "No algorithm decides every unrestricted instance."]
      ],
      callout: "Linearization and interval propagation can help without turning every nonlinear problem into a complete linear one.",
      sources: ["arithmetic", "i:nlsat-mc-sat", "p:nlsat"],
      notes: "What: Separate difference arithmetic, nonlinear reals and nonlinear integers. Why: Syntax and domain determine which completeness claims are justified. When: Qualify polynomial: this statement does not promise complete support for arbitrary transcendental functions or all Z3 input constructs."
    },
    {
      id: "solver-protocol", group: "programming",
      title: "Treat check() as a three-way protocol.",
      summary: "sat gives a model, unsat rules one out, and unknown does neither.",
      kind: "protocol",
      captions: ["Which result is most dangerous to collapse into a simple yes-or-no return value?", "An unfinished answer. Treating resource exhaustion or an incomplete procedure as a proof can invalidate the entire application, even when every assertion was encoded correctly."],
      example: "Worked Z3Py protocol / x*x = 4 is satisfiable; other branches show required handling",
      cards: [
        ["sat -> inspect", "A witness such as x = -2 satisfies the assertion."],
        ["unsat -> conclude", "The asserted formula has no model."],
        ["unknown -> investigate", "Inspect reason_unknown(); do not claim either conclusion."]
      ],
      code: "from z3 import *\nx = Int('x')\ns = Solver()\ns.add(x * x == 4)\nr = s.check()\nif r == sat:\n    print(s.model().eval(x))\nelif r == unsat:\n    print('No model')\nelse:\n    print(s.reason_unknown())",
      callout: "Models witness the asserted formula, not your unstated intentions.",
      sources: ["programming", "p:solver-interfacing", "p:models"],
      notes: "What: Branch on all three check results. Why: Timeouts and incomplete procedures must not be interpreted as proofs. When: Explain that there can be multiple valid models, and model completion can supply otherwise unspecified interpretations."
    },
    {
      id: "incremental-queries", group: "programming", kind: "trace",
      title: "Change the question. Keep the context.",
      summary: "Scopes and assumptions support related queries without rebuilding the entire encoding.",
      captions: ["After a temporary contradiction, did we damage the original problem?", "Watch the active context. Removing the scope restores the base, and an assumption belongs to one query rather than becoming a permanent assertion."],
      example: "Worked incremental session / active assertions change with the query",
      states: ["Base: x >= 0 / sat", "Base + scoped x < 0 / unsat", "Base only / sat", "Base + guarded rule / unsat with a; sat without a"],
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
      title: "Two labels explain the conflict.",
      summary: "A tracked core isolates incompatible requirements without blaming every assertion.",
      staged: true,
      captions: ["Three requirements went in. Must we report all three as broken?", "No. The incompatible bounds already explain the failure. Stable labels turn that mathematical fact into a diagnostic an application can present to its author."],
      example: "Worked Z3Py example / core order unspecified; minimality is not promised",
      code: "x = Int('x')\ns = Solver()\ns.assert_and_track(x >= 2, 'lower')\ns.assert_and_track(x <= 1, 'upper')\ns.assert_and_track(x != 100, 'irrelevant')\nassert s.check() == unsat\nprint(s.unsat_core())  # lower and upper; order unspecified",
      cards: [
        ["lower: x >= 2", "No value can also satisfy upper: x <= 1."],
        ["Core: {lower, upper}", "These two labels are already inconsistent. The extra x != 100 is unnecessary."],
        ["Report only what the result proves", "A core is not automatically minimum or subset-minimal; untracked base assertions still apply."]
      ],
      callout: "An unsat core is a conflicting subset, not a full proof certificate.",
      sources: ["programming", "p:cores", "i:certificates-and-unsatisfiable-cores"],
      notes: "What: Give constraints stable application-level labels. Why: This turns a solver result into a useful requirements diagnostic. When: Mention that untracked base assertions remain part of the context. Core minimization is a separate task, and smallest cardinality differs from subset minimality."
    },
    {
      id: "tactics-and-enumeration", group: "programming",
      title: "Block a pair. Keep the others.",
      summary: "Projected model enumeration removes one observable tuple without excluding the remaining tuples.",
      kind: "enumeration",
      captions: ["If the solver has many internal choices, what should count as a different answer?", "Choose the observations the application cares about. Blocking just those values prevents duplicates without pretending that one printed model captured every possible interpretation."],
      example: "Illustrative enumeration order / the executable loop may return a different order",
      code: "x, y = Ints('x y')\ns = Solver()\ns.add(x >= 0, x <= 1, y >= 0, y <= 1)\nwhile s.check() == sat:\n    m = s.model()\n    print(m.eval(x), m.eval(y))\n    s.add(Or(x != m.eval(x), y != m.eval(y)))",
      callout: "Finite domains make this loop terminate. Tactics separately compose goal transformations and reconstruct results with model converters.",
      sources: ["programming", "p:blocking-evaluations", "p:tactics", "i:model-converters"],
      notes: "What: Program a loop around the solver rather than treating it as one function call. Why: Model enumeration and custom search are application protocols. When: The example intentionally uses a finite domain. The full lecture also covers ranges and user propagators."
    },
    {
      id: "shared-equalities", group: "cooperation", kind: "trace",
      title: "Separate theories must agree on shared values.",
      summary: "Arithmetic and uninterpreted functions can be locally consistent but jointly inconsistent.",
      captions: ["Why did both specialists accept a problem that fails when put together?", "They had not yet reconciled what their shared arguments denote. One forced equality crosses the boundary and turns the apparent agreement into an explicit conflict."],
      example: "Worked theory handoff / arithmetic forces the equality, not just one candidate",
      trace: [
        ["One mixed formula", "x <= y        y <= x        f(x) != f(y)"],
        ["Arithmetic speaks", "The inequalities force x = y.\nShare the equality with the equality engine."],
        ["Congruence responds", "x = y forces f(x) = f(y).\nThis contradicts f(x) != f(y)."],
        ["A combined explanation", "x <= y and y <= x force x = y.\nCongruence forces f(x) = f(y), contradicting f(x) != f(y).\nThe solvers need a common equality arrangement."]
      ],
      callout: "Classical Nelson-Oppen assumes disjoint non-equality signatures and stably infinite theories; it is not a blanket theorem for arbitrary combinations.",
      sources: ["combining", "i:mbtc", "p:smt-core"],
      notes: "What: Follow information across the arithmetic and EUF boundary. Why: Checking each purified part alone is insufficient. When: Explain purification and shared variables. Non-convex combinations may need equality case splits, and finite domains need additional care."
    },
    {
      id: "model-based-combination", group: "cooperation",
      title: "Reject an arrangement, not the whole formula.",
      summary: "An equality in a candidate model can guide search without being logically forced.",
      kind: "trace",
      captions: ["A local model chose identical values. Does that make their equality a theorem?", "No. A different arrangement can preserve all the original constraints. Rejecting this candidate is useful search progress, not a license to assert its accidental equalities permanently."],
      example: "Illustrative candidate models / not a recording of Z3's choices",
      trace: [
        ["The mixed formula", "x >= 0, y >= 0, f(x) != f(y)"],
        ["A tempting arrangement", "Arithmetic candidate: x = 0, y = 0.\nIts equality x = y would force f(x) = f(y)."],
        ["Reject this arrangement", "The candidate conflicts with f(x) != f(y).\nBut x >= 0 and y >= 0 do not entail x = y."],
        ["A common model", "Choose x = 0, y = 1; f(0) = 0, f(1) = 1.\nEvery original constraint holds. The formula is sat."]
      ],
      callout: "Equality in one candidate model is a proposal, not necessarily a logical consequence of the theory constraints.",
      sources: ["combining", "i:mbtc"],
      notes: "What: Contrast entailed equalities with model-suggested equalities. Why: The second can guide search without being valid as an unconditional propagation. When: Use the original theory-combination lecture for convexity, stable infiniteness and refined combinations."
    },
    {
      id: "e-matching", group: "cooperation", kind: "trace",
      title: "Instantiate where the ground terms point.",
      summary: "E-matching finds trigger matches modulo the current equality information.",
      captions: ["What if the useful application uses an equal term rather than the spelling in the pattern?", "Consult the equality classes before instantiating. The resulting ground instance is enough to expose the contradiction; no universal enumeration of terms was needed."],
      example: "Worked trigger example / equality-aware matching precedes the conflict",
      trace: [
        ["A quantified axiom", "For all x: f(x) = x\nChoose trigger f(x)."],
        ["Ground equality information", "a = b and f(a) != b.\nThe application f(a) is available in the e-graph."],
        ["Match and instantiate", "Matching f(x) permits x := a (and equal b).\nGenerate the instance f(a) = a."],
        ["Close the conflict", "f(a) = a and a = b imply f(a) = b.\nThis contradicts f(a) != b. The instance is enough."]
      ],
      callout: "Triggers control instance generation; a missing match is not a proof of satisfiability.",
      sources: ["quantifiers", "i:e-matching-mourab07", "p:smt-core"],
      notes: "What: Turn a universal formula into a needed ground instance. Why: Naively instantiating every term is impossible. When: Discuss matching loops and sensitivity to trigger choices. Matching uses the e-graph's equality state, not just string matching."
    },
    {
      id: "mbqi-and-qsat", group: "cooperation",
      title: "One negative value defeats a universal claim.",
      summary: "MBQI challenges a candidate interpretation and turns a counterexample into a useful instance.",
      kind: "trace",
      captions: ["Can a ground candidate look consistent while violating the intended universal rule?", "Certainly. A single offending argument reveals what the candidate missed. Refinement constrains that argument, but one repaired value does not by itself establish the universal rule."],
      example: "Illustrative MBQI refinement / functions from integers to integers",
      trace: [
        ["The universal obligation", "For all x: x >= 0 implies f(x) >= 0."],
        ["A ground candidate", "A candidate interpretation assigns f(0) = -1.\nNo current ground instance has ruled this out."],
        ["Challenge at x = 0", "0 >= 0 is true, but f(0) >= 0 is false.\nThe candidate violates the quantified formula."],
        ["Add an instance and repeat", "Add: 0 >= 0 implies f(0) >= 0.\nThis excludes f(0) = -1, not every possible violation."]
      ],
      callout: "MBQI complements E-matching. QSAT instead uses projection and strategies in supported theories; neither is a recipe for all quantified SMT.",
      sources: ["quantifiers", "i:quantifiers", "i:qsat", "p:qsat"],
      notes: "What: Compare syntax-driven instantiation with model-driven refinement. Why: A candidate that satisfies ground instances may still violate a universal quantifier. When: Avoid implying that absence of a found counterexample always certifies the model; completeness depends on the fragment and procedure."
    },
    {
      id: "horn-invariants", group: "cooperation",
      title: "An invariant summarizes infinitely many steps.",
      summary: "Constrained Horn clauses describe reachability; inductive invariants can prove safety.",
      kind: "invariant",
      captions: ["Checking a few executions is easy. How can we cover every length?", "Find a region containing the start, closed under the transition, and disjoint from bad states. Those three obligations replace an unbounded collection of trace checks."],
      example: "Worked integer transition system / the guard stops at 10",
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
      captions: ["Can the best value of each objective be achieved at the same time?", "Not necessarily. Try independent optimization at the middle budget: its ideal lies beyond the feasible boundary. Priority order and trade-off frontiers answer different questions."],
      callout: "Illustrative finite enumeration: x, y are integers in 0..6, x + y <= budget; maximize both coordinates.",
      sources: ["optimization", "p:optimization", "p:multiple-objectives"],
      notes: "What: Change budget and objective priority. Why: Two objectives need a combination semantics. When: Lex maximizes x first, then y at the best x. Box reports independent maxima; they need not coexist. Pareto keeps all nondominated points. The widget is exhaustive on its displayed finite domain, not a live Optimize instance."
    },
    {
      id: "maxsat-and-soft-constraints", group: "frontiers",
      title: "A soft constraint is a preference, not a promise.",
      summary: "MaxSAT and optimization preserve hard constraints while trading off objectives.",
      kind: "weights",
      captions: ["One preference must lose. Does that make the returned solution wrong?", "No. Feasibility protects mandatory requirements, while weighted preferences define which compromise is better. The visual comparison makes that distinction visible before we inspect the API calls."],
      example: "Worked finite example / bars show satisfied soft weight, not measured performance",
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
      title: "Repair values, explain algebra, or grow equalities.",
      summary: "Alternative engines expose different structure; they do not supply interchangeable guarantees.",
      kind: "comparison",
      captions: ["If the Boolean abstraction hides useful structure, what else can guide progress?", "We can adjust values, reason with algebraic assignments, or accumulate equivalent terms. Each move manipulates a different object, so its success and failure mean different things."],
      example: "Illustrative contrasts / these rows are not an execution trace or performance comparison",
      columns: ["Approach", "Object being changed", "What progress means"],
      rows: [
        ["Local search", "(4,6) -> (3,7) for x+y=10, x*y=21", "Repair values: 24 becomes 21. A witness is not an unsat proof."],
        ["NLSAT / MCSAT", "Assignments and polynomial explanations", "Exploit algebraic structure; NLSAT decides its supported real fragment."],
        ["Equality saturation", "x+y and y+x enter one equivalence class", "Grow equalities, not a set of satisfying assignments."]
      ],
      callout: "These are complementary reasoning strategies, not interchangeable completeness guarantees.",
      sources: ["topics", "i:solver-cores", "i:nlsat-mc-sat"],
      notes: "What: Connect the Lecture 10 topics to earlier solver architecture. Why: No one representation is ideal for all constraints. When: Separate the lecture overview's broad co-engine agenda from the detailed local-search, saturation and proof material in the topic slides."
    },
    {
      id: "proofs-and-preprocessing", group: "frontiers",
      title: "An eliminated variable still needs a value.",
      summary: "Preprocessing may shrink a query, but reconstruction must answer the original one.",
      kind: "trace",
      captions: ["A simplifier removed a variable. May the application forget it too?", "The internal problem can be smaller while the external contract stays unchanged. Reconstruct the missing value, and preserve the substitution when a later query mentions that variable again."],
      example: "Worked reconstruction / schematic substitution, not a tactic execution log",
      trace: [
        ["The original query", "x = y + 1 and y >= 0"],
        ["Eliminate and solve", "Remember x := y + 1.\nSolve y >= 0; one witness is y = 0."],
        ["Reconstruct the answer", "Recover x = 1 from y = 0.\nThe pair (x,y) = (1,0) satisfies the original query."],
        ["Respect the next query", "If a scope adds x < 0, also require y + 1 < 0.\nTogether with y >= 0, that query is unsat."]
      ],
      sources: ["topics", "i:certificates", "i:tactics", "i:incrementality"],
      notes: "What: The solver pipeline must preserve meaning and support reconstruction. Why: Eliminating a variable does not remove the application's need to interpret it. When: Use the incremental pre/in-processing supplement for replay and the topic lecture for proof formats and theory inference justifications."
    },
    {
      id: "build-a-theory", group: "frontiers",
      title: "Carry membership from signature to conflict.",
      summary: "The course's finite-set project makes each layer preserve one semantic obligation.",
      captions: ["How do we know the new theory is more than convenient notation?", "Carry one test through its entire lifecycle. The syntax, rewrite, propagation reason and public answer must all agree on why that test fails."],
      example: "Worked finite-set obligation / a in (S union empty), S subset T, a not in T",
      flow: [
        ["Define", "Terms: Member(a,S), Union(S,empty), Subset(S,T)."],
        ["Simplify", "S union empty = S. The first assertion becomes a in S."],
        ["Propagate", "a in S and S subset T imply a in T. Retain both premises."],
        ["Explain", "a in T conflicts with a not in T. Expose unsat and its justification."]
      ],
      callout: "Project question: which semantic invariant must each layer preserve?",
      sources: ["overview", "i:data-structure-and-algorithm-internals", "p:all-smt-with-user-propagators"],
      notes: "What: Close the loop from user-visible operators to internal obligations. Why: A new syntax form alone is not a new complete solver. When: Point students to the existing project ideas; choose a bounded implementation or experiment with a crisp correctness claim."
    },
    {
      id: "reading-and-projects", group: "finale", kind: "reading",
      title: "Turn one encoding into a solver experiment.",
      summary: "Return to the opening witness, challenge it, then explain the changed answer.",
      example: "Worked follow-up / reproduce, tighten, and explain the opening query",
      staged: true,
      captions: ["What is the smallest experiment that ties the whole course together?", "Start with the opening query, tighten its budget, and explain the lost witness. Then choose one internal mechanism to instrument or extend, rather than building an entire solver at once."],
      cards: [
        ["1 / Reproduce a witness", "Use Programming Z3 to encode x >= 2, y >= 1, x + y <= 5."],
        ["2 / Explain a failure", "Lower the budget to 2. Follow the arithmetic explanation in Z3 Internals."],
        ["3 / Extend one layer", "Choose a course project: add a propagator, inspect a proof, or develop a finite-set rule."]
      ],
      sources: ["i:intro", "p:intro", "overview"],
      notes: "What: End with the two complementary reading paths. Why: Understanding internals and programming the API reinforce each other. When: This deck is a conceptual companion, not a slide-for-slide replacement. Original source documents remain authoritative for detailed derivations."
    }
  ]
};
