# Guest Lecture material at TU Wien October 2025

[Lecture Overview](https://z3prover.github.io/slides/guest-lectures-wien-2025/lectures.html)

[Inside Z3 - Interactive Cracktro companion](https://z3prover.github.io/slides/guest-lectures-wien-2025/cracktro/)

The companion covers all ten lecture topics with staged explanations, speaker notes,
source links into [Z3 Internals](https://z3prover.github.io/papers/z3internals.html)
and [Programming Z3](https://z3prover.github.io/papers/programmingz3.html), and small
interactive model, array and optimization explorers. These widgets use explanatory
traces or finite enumeration, not a live Z3 instance. The original slides below
remain the detailed reference.

Use **Right/Space** to advance, **G** for the map, **/** to search, **N** for notes,
**T** to change skin, **Q** to toggle motion, and **M** for opt-in sound.
The map also offers a reading view. For a shorter route, append
`#inside-z3&tour=overview` to the companion URL.

To preview with paper links intact, run `python -m http.server 8000` from the
repository root, then open
`http://localhost:8000/slides/guest-lectures-wien-2025/cracktro/`.
No build step or external runtime service is required.
Edit `cracktro/content.js` for the shared slide content and notes,
`cracktro/deck.js` for interactions, and `cracktro/styles.css` for the presentation.
Captions for all slides and band headers live in `content.js`; **C** enables them
in kiosk mode.

### Story Rank maintenance

`cracktro/slides.md` stores the per-slide Story Rank rubric scores, explanations
and fingerprints, including the title and all band headers. These are editorial
assessments, not measured solver performance. Teaching examples are labeled
illustrative, and no author-nominated calibration slides were available.

From the lecture directory, use Node.js to synchronize maintenance metadata:

```powershell
node .\cracktro\story.mjs --out "$env:TEMP\z3-story-rank"
node .\cracktro\story.mjs --check
```

Use the **v0.4.1** Cracktro `story/rank-extract.js` in a dedicated full-motion
preview (`?motion=1`, browser reduced motion disabled), reviewing both first and
final frames. Pass its extraction to `story/rank.mjs signals` with
`--slides .\cracktro\slides.md --deck "$env:TEMP\z3-story-rank\source.js"`.
Score every slide, including headers; run `rank --all`, revise anything below 80,
re-extract, and use `store` to write fresh Rank fields. Keep extracts, screenshots
and score JSON in temporary/session storage, not in this repository.
`story.mjs` preserves tool-written ranks verbatim; it never scores slides.
Its generated source includes the shared renderer, CSS and runtime hash in every
slide fingerprint, so shared changes invalidate dependent ranks. After storing,
run `signals` again without `--fresh` to confirm all scores are current.

Cracktro runtime/font assets are vendored from the MIT-licensed
[v0.4.1 release](https://github.com/githubnext/cracktro/releases/tag/v0.4.1);
the font licenses are included alongside the fonts. The runtime archive SHA-256 is
`ba1babfd4786819bd9a921ff27ff05deba357a592dff29faae7ad7f1115f8a7c`.

* [Lecture 1 - introduction to SMT](https://z3prover.github.io/slides/guest-lectures-wien-2025/lecture1-z3intro.pptx)
* [Lecture 2 - SMT solving fundamentals](https://z3prover.github.io/slides/guest-lectures-wien-2025/lecture2-smt-solving.pptx).

  * [PDF](https://z3prover.github.io/slides/guest-lectures-wien-2025/lecture2-smt-solving.pdf).
  * [Incremental Pre/in-processing for SMT](https://z3prover.github.io/slides/guest-lectures-wien-2025/replay.html)

* [Lecture 3-4 - Theory Solvers](https://z3prover.github.io/slides/guest-lectures-wien-2025/lecture3-theories.pptx)
  * [PDF](https://z3prover.github.io/slides/guest-lectures-wien-2025/lecture3-theories.pdf)
* [Lecture 4-5 - Solving Arithmetic](https://z3prover.github.io/slides/guest-lectures-wien-2025/lecture4-arithmetic.html)
* [Lecture 6 - Programming Z3](https://z3prover.github.io/slides/guest-lectures-wien-2025/lecture6-programming-z3.html)
  * [Solving Ranges](https://z3prover.github.io/slides/guest-lectures-wien-2025/ranges.html)
* [Lecture 7 - Combining Theory Solvers](https://z3prover.github.io/slides/guest-lectures-wien-2025/lecture7-combining.html)
  * [LIA * reduction](https://z3prover.github.io/slides/guest-lectures-wien-2025/lia-star-reduction.html)
* [Lecture 8 - Quantifiers](https://z3prover.github.io/slides/guest-lectures-wien-2025/lecture8-quantifiers.html)
* [Lecture 9 - Optimization Modulo Theories](https://z3prover.github.io/slides/guest-lectures-wien-2025/SCSS-2014.pptx)
  * [PDF](https://z3prover.github.io/slides/guest-lectures-wien-2025/SCSS-2014.pdf)
* [Lecture 10 - Topics in SMT](https://z3prover.github.io/slides/guest-lectures-wien-2025/lecture10-topics.html)



[Project ideas](https://z3prover.github.io/slides/guest-lectures-wien-2025/projects)

