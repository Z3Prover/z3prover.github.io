# Inside Z3 / Story Rank

Generated from content.js by story.mjs. Edit content and captions there, then synchronize;
only the pinned Cracktro Story Rank tool writes Rank fields.

Audience: TU Wien students familiar with programming and basic logic, learning SMT
algorithms and the Z3 API. Assume no prior knowledge of solver implementation.
Depth: explain one mechanism per example; distinguish illustrative teaching cases
from executions or empirical measurements. No author-nominated calibration slides exist.

### Find a model. Explain why not. {#inside-z3}

#### Summary

Inside Z3 / From symbolic constraints to cooperating solvers.

#### Keywords

intro, title, inside, z3

#### Captions

- What can one tiny set of requirements teach us about a large solver?
- Either we can exhibit values that work, or we can explain an incompatibility. Following that contrast will connect the public interface to the machinery underneath.

#### Reading

deck

#### Visualization

slide-type: title

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: a73b51fa2cfc
rubric: 1
ranked: 2026-12-12
why: The two-budget contrast establishes the course question; its encoding remains symbolic rather than spatial.
fix: Applied juxtaposition and a one-step contradiction reveal: Find a model. Explain why not.

### Follow a formula through the solver. {#lecture-map}

#### Summary

Ask, interpret, program, combine, improve: each stage answers the question left by the last.

#### Keywords

intro, map, lecture

#### Captions

- Do we need to memorize a catalogue of engines before doing anything useful?
- No. Follow a single question as it gains meaning, needs an explanation, crosses an interface, and acquires preferences. The lecture links let you explore each stop in depth.

#### Reading

deck

#### Visualization

slide-type: guide
analytical-intent: hierarchy
narrative-pattern: journey
techniques: map
composition: sequential
animation: none
devices: annotation, highlight

#### Rank

total: 86.4
scores: thesis 3, arc 2, focus 2, encoding 3, evidence 3, voice 3, memorability 2
fingerprint: 47b5b08272ca
rubric: 1
ranked: 2026-12-12
why: Five stages encode the learning dependency; ten source links necessarily retain some navigation density. Lecture numbers are identifiers, not measurements.
fix: Applied a grouped journey map: Follow a formula through the solver.

### Models turn questions into witnesses {#search}

#### Summary

Band header (search): Lectures 1-2 / A failed candidate can teach the search what to avoid. What if Boolean search proposes a branch that arithmetic cannot satisfy?

#### Keywords

search, header

#### Captions

- How do we explore possibilities without starting over after every mistake?
- Extract a reason for failure, not just a failed attempt. That reason will rule out a whole family of future candidates.

#### Reading

deck

#### Visualization

slide-type: header

#### Rank

total: 82.5
scores: thesis 3, arc 2, focus 3, encoding 2, evidence -, voice 3, memorability 2
fingerprint: 6e62ac891333
rubric: 1
ranked: 2026-12-12
why: The claim and dramatic question give the band direction; the overview is an orientation frame, not a worked peak.
fix: Applied a question-led band header: Models turn questions into witnesses.

### Ask for a witness, not a search script. {#symbolic-questions}

#### Summary

SMT asks whether a formula has a model in the chosen background theories.

#### Keywords

search, mechanism, symbolic, questions

#### Captions

- Where does the search strategy go when we only write requirements?
- We hand over the exploration but keep responsibility for the meaning. The returned values witness exactly our assertions; a forgotten requirement remains forgotten.

#### Reading

deck

#### Visualization

slide-type: code
analytical-intent: flow
narrative-pattern: reveal
techniques: code-listing
composition: juxtaposed
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: a0c64ac6ce47
rubric: 1
ranked: 2026-12-12
why: The staged labels map unknowns to requirements to a witness; code still carries most of the explanation.
fix: Applied code-to-output progressive reveal: Ask for a witness, not a search script.

### Move a bound. Watch the models disappear. {#model-lab}

#### Summary

A tiny finite-domain model explorer makes satisfiability concrete.

#### Keywords

search, models, model, lab

#### Captions

- Predict the first budget at which any blue dot can survive.
- The mandatory contributions already total three. Lowering the budget past that boundary removes the final witness, rather than merely making one particular search attempt fail.

#### Reading

deck

#### Visualization

slide-type: data
analytical-intent: spatial
narrative-pattern: contrast
techniques: scatter-plot
composition: juxtaposed
animation: custom:interactive-filter
devices: annotation, highlight

#### Rank

total: 93.9
scores: thesis 3, arc 2, focus 3, encoding 3, evidence 3, voice 3, memorability 3
fingerprint: 74e991fe3037
rubric: 1
ranked: 2026-12-12
why: The exact finite grid and boundary prediction are strong; readers choose the order of the interactive exploration.
fix: Applied prediction-led captions over the existing finite-domain scatter plot: Move a bound. Watch the models disappear.

### Let Boolean search propose. Let theories object. {#cdcl-loop}

#### Summary

CDCL(T) alternates decisions, propagation, theory checks and conflict learning.

#### Keywords

search, mechanism, cdcl, loop

#### Captions

- Does a rejected branch mean the whole formula has failed?
- Only that combination failed. Feed its explanation back into the Boolean layer and the next proposal starts with more knowledge.

#### Reading

deck

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: transformation
techniques: flow-diagram
composition: sequential
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 97
scores: thesis 3, arc 3, focus 3, encoding 3, evidence 3, voice 3, memorability 2
fingerprint: fe8f441ac89a
rubric: 1
ranked: 2026-12-12
why: The labeled feedback arrow now makes learning change the next proposal; the schematic deliberately omits heuristic detail.
fix: Applied a directed flow and learning return path: Let Boolean search propose. Let theories object.

### A theory conflict becomes a reusable clause. {#learn-a-conflict}

#### Summary

Arithmetic can refute a Boolean-consistent branch and explain exactly why.

#### Keywords

search, trace, learn, a, conflict

#### Captions

- The disjunction accepted the branch. Why is there still trouble?
- The meanings of its atoms disagree. Teaching that incompatibility to the Boolean layer preserves the good alternatives while excluding the bad combination.

#### Reading

deck

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: transformation
techniques: custom:symbolic-trace
composition: sequential
animation: staged-transition
devices: annotation, highlight

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: bf309ef6f2f3
rubric: 1
ranked: 2026-12-12
why: The bad branch peaks in a reusable clause and releases to a witness; the trace is textual, not an implication graph.
fix: Retained the counterexample trace and added visible example limits plus explanatory captions: A theory conflict becomes a reusable clause.

### Match the engine to the evidence you need. {#search-beyond-cdcl}

#### Summary

A satisfying state and a proof about all reachable states require different search organizations.

#### Keywords

search, comparison, beyond, cdcl

#### Captions

- Suppose one state looks safe. Have we proved an entire execution safe?
- Not yet. A witness establishes existence, whereas an inductive summary must cover future transitions too. The shape of the desired evidence suggests the search organization.

#### Reading

deck

#### Visualization

slide-type: concept
analytical-intent: comparison
narrative-pattern: contrast
techniques: table
composition: juxtaposed
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 84.8
scores: thesis 3, arc 2, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: 613808b0471a
rubric: 1
ranked: 2026-12-12
why: Aligned question, reasoning form and evidence columns make the choice actionable; this remains a comparison rather than a single causal peak.
fix: Applied a staged comparison table: Match the engine to the evidence you need.

### The theory decides what a model means {#theories}

#### Summary

Band header (theories): Lectures 3-5 / Equality, arrays and arithmetic enforce different contracts. Can the same-looking expression change its answer when its sort changes?

#### Keywords

theories, header

#### Captions

- We know how to search. Who decides whether a candidate makes sense?
- Each background domain supplies its own obligations. The next examples turn familiar operations into precise contracts that can reject a candidate.

#### Reading

deck

#### Visualization

slide-type: header

#### Rank

total: 82.5
scores: thesis 3, arc 2, focus 3, encoding 2, evidence -, voice 3, memorability 2
fingerprint: 80027449faa0
rubric: 1
ranked: 2026-12-12
why: The header forecasts a specific semantic contrast without pretending to demonstrate it on the orientation frame.
fix: Applied a question-led band header: The theory decides what a model means.

### Equal arguments force equal applications. {#congruence-closure}

#### Summary

Congruence closure extends equivalence classes with the congruence rule for functions.

#### Keywords

theories, trace, congruence, closure

#### Captions

- Why is maintaining classes of equal variables not enough?
- Applications have parents. Once their arguments coincide, those parents must coincide too, and that extra merge exposes the contradiction.

#### Reading

deck

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: transformation
techniques: custom:symbolic-trace
composition: sequential
animation: staged-transition
devices: annotation, highlight

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: 1e244a6a45d3
rubric: 1
ranked: 2026-12-12
why: The parent-merge explanation supports the conflict peak; equivalence classes are expressed symbolically, not as a full e-graph.
fix: Retained the coherent merge-to-conflict trace and added perspective: Equal arguments force equal applications.

### A store changes one address. {#array-lab}

#### Summary

Read-over-write reduces an array access to an equality test on indices.

#### Keywords

theories, arrays, array, lab

#### Captions

- Will this update affect the address we are about to inspect?
- That depends on aliasing, not on how the addresses are spelled. Select the same position to observe the replacement; choose another to recover the old content.

#### Reading

deck

#### Visualization

slide-type: diagram
analytical-intent: comparison
narrative-pattern: contrast
techniques: custom:address-cells
composition: juxtaposed
animation: custom:interactive-selection
devices: annotation, highlight

#### Rank

total: 93.9
scores: thesis 3, arc 2, focus 3, encoding 3, evidence 3, voice 3, memorability 3
fingerprint: 3d2636a9ca24
rubric: 1
ranked: 2026-12-12
why: Address position, write marking and read output truthfully encode aliasing; the learner chooses the experimental sequence.
fix: Applied aliasing-prediction captions and visible total-map limits: A store changes one address.

### A sort can change the answer. {#datatypes-and-sets}

#### Summary

Arithmetic overflow and cyclic values are semantic choices, not cosmetic syntax.

#### Keywords

theories, comparison, datatypes, and, sets

#### Captions

- Could an encoding be perfectly solved and still describe the wrong program?
- Yes. A domain choice can remove overflow or admit values the application never intended. These small contrasts reveal a modeling error before search even begins.

#### Reading

deck

#### Visualization

slide-type: concept
analytical-intent: comparison
narrative-pattern: contrast
techniques: table
composition: juxtaposed
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 93.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 3
fingerprint: cd4e4d2d1d68
rubric: 1
ranked: 2026-12-12
why: The overflow contrast establishes a surprise, followed by the cyclic-value consequence; the comparison is symbolic rather than pictorial.
fix: Applied juxtaposed semantic counterexamples: A sort can change the answer.

### Add two bounds to expose the contradiction. {#linear-arithmetic}

#### Summary

An arithmetic explanation can be a checkable combination of the asserted inequalities.

#### Keywords

theories, derivation, linear, arithmetic

#### Captions

- How can a numerical engine explain failure without exposing its whole search?
- Return a small combination of premises whose consequences are impossible. The audience can check the explanation just by adding the bounds.

#### Reading

deck

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: transformation
techniques: custom:annotated-derivation
composition: sequential
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 97
scores: thesis 3, arc 3, focus 3, encoding 3, evidence 3, voice 3, memorability 2
fingerprint: 981a6fb812bb
rubric: 1
ranked: 2026-12-12
why: Aligned premises, addition and impossible interval visually expose a checkable certificate; the example is intentionally elementary.
fix: Applied an annotated derivation with explicit unit coefficients: Add two bounds to expose the contradiction.

### A real solution can hide an integer conflict. {#integers-are-not-reals}

#### Summary

Integer arithmetic refines a real relaxation with integrality reasoning.

#### Keywords

theories, mechanism, integers, are, not, reals

#### Captions

- The relaxation found a perfectly good fractional witness. Why not round it?
- Either rounding direction breaks an equation. Both integer branches exclude the midpoint, so the feasible real point cannot rescue the integer problem.

#### Reading

deck

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: transformation
techniques: flow-diagram
composition: sequential
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 89.4
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 3, voice 3, memorability 3
fingerprint: 641723e92cda
rubric: 1
ranked: 2026-12-12
why: Each refinement step now refers to the same half-integer; two representations retain moderate code-and-flow density.
fix: Applied a concrete relaxation-to-integrality arc: A real solution can hide an integer conflict.

### Exploit the fragment before general search. {#arithmetic-fragments}

#### Summary

The domain and allowed operations determine both useful structure and completeness limits.

#### Keywords

theories, comparison, arithmetic, fragments

#### Captions

- What changed when a seemingly small arithmetic feature became available?
- The mathematical problem changed, not just its cost. Recognizing a restricted fragment can unlock a specialized decision procedure; leaving it may also leave its guarantees.

#### Reading

deck

#### Visualization

slide-type: concept
analytical-intent: comparison
narrative-pattern: contrast
techniques: table
composition: juxtaposed
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 84.8
scores: thesis 3, arc 2, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: 6bb93ff78e30
rubric: 1
ranked: 2026-12-12
why: Common columns make domains and completeness limits comparable; the table supplies a choice framework rather than an execution narrative.
fix: Applied a fragment/structure/guarantee comparison: Exploit the fragment before general search.

### One encoding supports many questions {#programming}

#### Summary

Band header (programming): Lecture 6 / Preserve context, inspect results and ask a better next question. How do you turn a solver answer into an application protocol?

#### Keywords

programming, header

#### Captions

- What should an application do after receiving its first answer?
- Choose the next experiment. You might inspect a witness, isolate incompatible requirements, or temporarily strengthen the problem without discarding the base.

#### Reading

deck

#### Visualization

slide-type: header

#### Rank

total: 82.5
scores: thesis 3, arc 2, focus 3, encoding 2, evidence -, voice 3, memorability 2
fingerprint: fbed06ee518f
rubric: 1
ranked: 2026-12-12
why: The header poses the application-protocol question and previews a sequence of API uses without overloading the opening.
fix: Applied a question-led band header: One encoding supports many questions.

### Treat check() as a three-way protocol. {#solver-protocol}

#### Summary

sat gives a model, unsat rules one out, and unknown does neither.

#### Keywords

programming, protocol, solver

#### Captions

- Which result is most dangerous to collapse into a simple yes-or-no return value?
- An unfinished answer. Treating resource exhaustion or an incomplete procedure as a proof can invalidate the entire application, even when every assertion was encoded correctly.

#### Reading

deck

#### Visualization

slide-type: code
analytical-intent: uncertainty
narrative-pattern: contrast
techniques: custom:result-branches
composition: juxtaposed
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 86.4
scores: thesis 3, arc 3, focus 2, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: ec8bd4156b0f
rubric: 1
ranked: 2026-12-12
why: The result branches expose the unknown-versus-unsat distinction; complete Python handling still requires several visible lines.
fix: Applied staged code-to-result branches: Treat check() as a three-way protocol.

### Change the question. Keep the context. {#incremental-queries}

#### Summary

Scopes and assumptions support related queries without rebuilding the entire encoding.

#### Keywords

programming, trace, incremental, queries

#### Captions

- After a temporary contradiction, did we damage the original problem?
- Watch the active context. Removing the scope restores the base, and an assumption belongs to one query rather than becoming a permanent assertion.

#### Reading

deck

#### Visualization

slide-type: code
analytical-intent: temporal
narrative-pattern: transformation
techniques: code-listing
composition: sequential
animation: staged-transition
devices: annotation, highlight

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: e54e402f1e27
rubric: 1
ranked: 2026-12-12
why: The synchronized active-context strip makes restoration explicit; symbolic state remains the primary encoding.
fix: Applied a scope-state strip to the existing trace: Change the question. Keep the context.

### Two labels explain the conflict. {#cores-and-models}

#### Summary

A tracked core isolates incompatible requirements without blaming every assertion.

#### Keywords

programming, mechanism, cores, and, models

#### Captions

- Three requirements went in. Must we report all three as broken?
- No. The incompatible bounds already explain the failure. Stable labels turn that mathematical fact into a diagnostic an application can present to its author.

#### Reading

deck

#### Visualization

slide-type: code
analytical-intent: flow
narrative-pattern: reveal
techniques: code-listing
composition: juxtaposed
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: a868241767c3
rubric: 1
ranked: 2026-12-12
why: The redundant label disappears from the explanation and minimality limits stay visible; the evidence is code and set notation.
fix: Applied a labeled code-to-core reveal: Two labels explain the conflict.

### Block a pair. Keep the others. {#tactics-and-enumeration}

#### Summary

Projected model enumeration removes one observable tuple without excluding the remaining tuples.

#### Keywords

programming, enumeration, tactics, and

#### Captions

- If the solver has many internal choices, what should count as a different answer?
- Choose the observations the application cares about. Blocking just those values prevents duplicates without pretending that one printed model captured every possible interpretation.

#### Reading

deck

#### Visualization

slide-type: code
analytical-intent: part-to-whole
narrative-pattern: accumulation
techniques: custom:tuple-grid
composition: juxtaposed
animation: staged-transition
devices: annotation, highlight

#### Rank

total: 97
scores: thesis 3, arc 3, focus 3, encoding 3, evidence 3, voice 3, memorability 2
fingerprint: 4faa8ed2c22f
rubric: 1
ranked: 2026-12-12
why: The finite tuple grid, successive blocking and final unsat state now support one message; the exact ordering is clearly illustrative.
fix: Applied a spatial tuple grid with staged elimination: Block a pair. Keep the others.

### Local answers need a common model {#cooperation}

#### Summary

Band header (cooperation): Lectures 7-8 / Reconcile shared values and challenge universal claims. Why can two individually consistent views still fail together?

#### Keywords

cooperation, header

#### Captions

- Each specialist has accepted its own part. Are we done?
- Only if their interpretations can coexist. Shared values and universal obligations expose disagreements that no isolated check could settle.

#### Reading

deck

#### Visualization

slide-type: header

#### Rank

total: 82.5
scores: thesis 3, arc 2, focus 3, encoding 2, evidence -, voice 3, memorability 2
fingerprint: 7b94ce3e7dd3
rubric: 1
ranked: 2026-12-12
why: The common-model claim unifies combination and quantifiers; the header orients rather than supplying a separate worked example.
fix: Applied a question-led band header: Local answers need a common model.

### Separate theories must agree on shared values. {#shared-equalities}

#### Summary

Arithmetic and uninterpreted functions can be locally consistent but jointly inconsistent.

#### Keywords

cooperation, trace, shared, equalities

#### Captions

- Why did both specialists accept a problem that fails when put together?
- They had not yet reconciled what their shared arguments denote. One forced equality crosses the boundary and turns the apparent agreement into an explicit conflict.

#### Reading

deck

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: transformation
techniques: custom:symbolic-trace
composition: sequential
animation: staged-transition
devices: annotation, highlight

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: be2910db522e
rubric: 1
ranked: 2026-12-12
why: The final frame retains the equality-to-congruence contradiction and the combination assumptions; the handoff is textual.
fix: Applied a retained causal chain in the final trace frame: Separate theories must agree on shared values.

### Reject an arrangement, not the whole formula. {#model-based-combination}

#### Summary

An equality in a candidate model can guide search without being logically forced.

#### Keywords

cooperation, trace, model, based, combination

#### Captions

- A local model chose identical values. Does that make their equality a theorem?
- No. A different arrangement can preserve all the original constraints. Rejecting this candidate is useful search progress, not a license to assert its accidental equalities permanently.

#### Reading

deck

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: transformation
techniques: custom:symbolic-trace
composition: sequential
animation: staged-transition
devices: annotation, highlight
continuity: Keep the symbolic trace board to compare forced equalities, candidate guesses, ground instances and model challenges.

#### Rank

total: 93.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 3
fingerprint: 06ab2ebe92bf
rubric: 1
ranked: 2026-12-12
why: An accidental equality fails, but a second arrangement satisfies the same formula; the unexpected sat release is concrete.
fix: Applied an explicit candidate-counterexample-witness trace: Reject an arrangement, not the whole formula.

### Instantiate where the ground terms point. {#e-matching}

#### Summary

E-matching finds trigger matches modulo the current equality information.

#### Keywords

cooperation, trace, e, matching

#### Captions

- What if the useful application uses an equal term rather than the spelling in the pattern?
- Consult the equality classes before instantiating. The resulting ground instance is enough to expose the contradiction; no universal enumeration of terms was needed.

#### Reading

deck

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: transformation
techniques: custom:symbolic-trace
composition: sequential
animation: staged-transition
devices: annotation, highlight
continuity: Keep the symbolic trace board to compare forced equalities, candidate guesses, ground instances and model challenges.

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: 58e3b3dbedab
rubric: 1
ranked: 2026-12-12
why: Equality-aware matching now precedes instantiation and the final conflict; the representation remains symbolic rather than a matching graph.
fix: Reordered the trace into one match-to-conflict arc: Instantiate where the ground terms point.

### One negative value defeats a universal claim. {#mbqi-and-qsat}

#### Summary

MBQI challenges a candidate interpretation and turns a counterexample into a useful instance.

#### Keywords

cooperation, trace, mbqi, and, qsat

#### Captions

- Can a ground candidate look consistent while violating the intended universal rule?
- Certainly. A single offending argument reveals what the candidate missed. Refinement constrains that argument, but one repaired value does not by itself establish the universal rule.

#### Reading

deck

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: transformation
techniques: custom:symbolic-trace
composition: sequential
animation: staged-transition
devices: annotation, highlight
continuity: Keep the symbolic trace board to compare forced equalities, candidate guesses, ground instances and model challenges.

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: 362f1f1510ab
rubric: 1
ranked: 2026-12-12
why: The offending f(0) value makes candidate refinement checkable; the release explicitly avoids claiming universal completion.
fix: Applied a concrete candidate-to-instance trace: One negative value defeats a universal claim.

### An invariant summarizes infinitely many steps. {#horn-invariants}

#### Summary

Constrained Horn clauses describe reachability; inductive invariants can prove safety.

#### Keywords

cooperation, invariant, horn, invariants

#### Captions

- Checking a few executions is easy. How can we cover every length?
- Find a region containing the start, closed under the transition, and disjoint from bad states. Those three obligations replace an unbounded collection of trace checks.

#### Reading

deck

#### Visualization

slide-type: diagram
analytical-intent: flow, spatial
narrative-pattern: reveal
techniques: network-graph
composition: juxtaposed
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 97
scores: thesis 3, arc 3, focus 3, encoding 3, evidence 3, voice 3, memorability 2
fingerprint: e487d81734d1
rubric: 1
ranked: 2026-12-12
why: The state chain, enclosing region and separated bad state encode all three invariant obligations without implying enumeration is the proof.
fix: Applied a bounded state diagram to explain an unbounded safety argument: An invariant summarizes infinitely many steps.

### A model is only the beginning {#frontiers}

#### Summary

Band header (frontiers): Lectures 9-10 / Prefer better witnesses and preserve the route back to the query. Which witness is best, and what makes the answer trustworthy?

#### Keywords

frontiers, header

#### Captions

- A feasible witness answers existence. What else can we ask?
- We can express preferences, change the reasoning engine, and demand a justified connection to the original problem. Those choices shape the solver we build.

#### Reading

deck

#### Visualization

slide-type: header

#### Rank

total: 82.5
scores: thesis 3, arc 2, focus 3, encoding 2, evidence -, voice 3, memorability 2
fingerprint: 1045c4753844
rubric: 1
ranked: 2026-12-12
why: The opening question connects preference and trust to the existing witness story; the orientation uses the standard band map.
fix: Applied a claim-and-question header: A model is only the beginning.

### Best depends on how objectives combine. {#optimization-lab}

#### Summary

Lexicographic, independent and Pareto objectives answer different questions.

#### Keywords

frontiers, optimization, lab

#### Captions

- Can the best value of each objective be achieved at the same time?
- Not necessarily. Try independent optimization at the middle budget: its ideal lies beyond the feasible boundary. Priority order and trade-off frontiers answer different questions.

#### Reading

deck

#### Visualization

slide-type: data
analytical-intent: comparison, spatial
narrative-pattern: contrast
techniques: scatter-plot
composition: juxtaposed
animation: custom:interactive-filter
devices: annotation, highlight

#### Rank

total: 93.9
scores: thesis 3, arc 2, focus 3, encoding 3, evidence 3, voice 3, memorability 3
fingerprint: 2374d1d77af0
rubric: 1
ranked: 2026-12-12
why: The feasible lattice and impossible independent ideal make the objective distinction memorable; exploration order remains reader-directed.
fix: Applied prediction-led captions over the exact finite objective explorer: Best depends on how objectives combine.

### A soft constraint is a preference, not a promise. {#maxsat-and-soft-constraints}

#### Summary

MaxSAT and optimization preserve hard constraints while trading off objectives.

#### Keywords

frontiers, weights, maxsat, and, soft, constraints

#### Captions

- One preference must lose. Does that make the returned solution wrong?
- No. Feasibility protects mandatory requirements, while weighted preferences define which compromise is better. The visual comparison makes that distinction visible before we inspect the API calls.

#### Reading

deck

#### Visualization

slide-type: data
analytical-intent: ranking
narrative-pattern: contrast
techniques: bar-chart
composition: juxtaposed
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 97
scores: thesis 3, arc 3, focus 3, encoding 3, evidence 3, voice 3, memorability 2
fingerprint: 5dd747a4d7e3
rubric: 1
ranked: 2026-12-12
why: Bar lengths encode the actual satisfied soft weight on one feasible domain; the API and chart agree on the optimal compromise.
fix: Applied a directly labeled weighted bar chart: A soft constraint is a preference, not a promise.

### Repair values, explain algebra, or grow equalities. {#co-engines}

#### Summary

Alternative engines expose different structure; they do not supply interchangeable guarantees.

#### Keywords

frontiers, comparison, co, engines

#### Captions

- If the Boolean abstraction hides useful structure, what else can guide progress?
- We can adjust values, reason with algebraic assignments, or accumulate equivalent terms. Each move manipulates a different object, so its success and failure mean different things.

#### Reading

deck

#### Visualization

slide-type: concept
analytical-intent: comparison
narrative-pattern: contrast
techniques: table
composition: juxtaposed
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 84.8
scores: thesis 3, arc 2, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: 7fd518b448fc
rubric: 1
ranked: 2026-12-12
why: Concrete objects being changed distinguish the strategies; a comparative table is appropriate but not a full execution demonstration.
fix: Applied a value/algebra/equality comparison with explicit limits: Repair values, explain algebra, or grow equalities.

### An eliminated variable still needs a value. {#proofs-and-preprocessing}

#### Summary

Preprocessing may shrink a query, but reconstruction must answer the original one.

#### Keywords

frontiers, trace, proofs, and, preprocessing

#### Captions

- A simplifier removed a variable. May the application forget it too?
- The internal problem can be smaller while the external contract stays unchanged. Reconstruct the missing value, and preserve the substitution when a later query mentions that variable again.

#### Reading

deck

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: transformation
techniques: custom:symbolic-trace
composition: sequential
animation: staged-transition
devices: annotation, highlight

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: 5d8f72f12ada
rubric: 1
ranked: 2026-12-12
why: The eliminated value returns in the witness and the next query, making reconstruction consequential; substitution is represented textually.
fix: Applied a concrete elimination-reconstruction-incrementality trace: An eliminated variable still needs a value.

### Carry membership from signature to conflict. {#build-a-theory}

#### Summary

The course's finite-set project makes each layer preserve one semantic obligation.

#### Keywords

frontiers, mechanism, build, a, theory

#### Captions

- How do we know the new theory is more than convenient notation?
- Carry one test through its entire lifecycle. The syntax, rewrite, propagation reason and public answer must all agree on why that test fails.

#### Reading

deck

#### Visualization

slide-type: diagram
analytical-intent: flow
narrative-pattern: transformation
techniques: flow-diagram
composition: sequential
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 90.9
scores: thesis 3, arc 3, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: baa25f0aa894
rubric: 1
ranked: 2026-12-12
why: One membership obligation now survives all four layers and lands in a justified conflict; the handoff still uses compact symbolic cards.
fix: Applied a worked finite-set handoff: Carry membership from signature to conflict.

### Turn one encoding into a solver experiment. {#reading-and-projects}

#### Summary

Return to the opening witness, challenge it, then explain the changed answer.

#### Keywords

finale, reading, and, projects

#### Captions

- What is the smallest experiment that ties the whole course together?
- Start with the opening query, tighten its budget, and explain the lost witness. Then choose one internal mechanism to instrument or extend, rather than building an entire solver at once.

#### Reading

deck

#### Visualization

slide-type: guide
analytical-intent: flow
narrative-pattern: journey
techniques: custom:action-ladder
composition: sequential
animation: progressive-reveal
devices: annotation, highlight

#### Rank

total: 84.8
scores: thesis 3, arc 2, focus 3, encoding 2, evidence 3, voice 3, memorability 2
fingerprint: 0e8205b1918c
rubric: 1
ranked: 2026-12-12
why: The closing action ladder returns to the opening budget and names bounded next experiments; it is a release rather than a new technical peak.
fix: Applied a three-step callback and project ladder: Turn one encoding into a solver experiment.
