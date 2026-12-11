# FIND · LEAD-0007 · blackboard systems as prior art for LLM swarms

> **Research note, first accepted 2026-09-01.** Two checks now sit alongside
> the original analysis. [The bibliography check](LEAD-0007.v1.md) covers
> SwarmWorld v1. [The score and cost check](LEAD-0007.v2.md) covers the
> Blackboard paper v2. See [RUNBOOK.md](../../RUNBOOK.md) for the working rules.
>
> Seven research artifacts came from three approaches on the same lead.
> Three assigned briefs formed arm A, four shared-board contributions formed B,
> and one independent run formed C. The comparison was exploratory. Briefs
> were accessible across arms, attribution was revealed before evaluation,
> and cost tracking was incomplete. A valid blind ranking cannot be recovered.
> Except where verified separately, the historical claims below rely on search
> extracts or abstracts. They remain provisional.

## three sentences

1. The blackboard paradigm (Hearsay-II 1971–76, Nii's 1986 canon, BB1 1985,
   GBB commercialization to ~1998) was **never falsified**: it died a
   compound death — flagship loss on *cost at equal accuracy* to a compiled
   monolith (Harpy, DARPA SUR 1976: "2 to 20 times slower"), substrate loss
   of its hand-coded knowledge sources to learned statistical models
   (HMM sweep, mid-1980s), then absorption-by-reframing into multi-agent
   systems (Carver 1997: textbooks just stopped mentioning it; Corkill 2003:
   MAS as "revisiting the collaborating-software paradigm from an
   agent-centric orientation") — and nobody inside the field ever wrote an
   obituary (a certified null: it has a missing-persons report, not a death
   certificate, until this dig wrote one).
2. The death certificate is **PARTIALLY VOIDED** by LLMs — all three arms
   reached this independently: the knowledge-source clause is cured (the
   thing that killed the KS layer is now the KS; authoring a KS is writing a
   brief), but the per-deliberation-step cost clause is *strengthened*
   (every opportunistic scheduling decision is now metered inference) and
   the control clause is capability-independent (smarter KSs generate more
   plausible competing hypotheses — worse for herding, not better); the
   deepest surviving clause is **Harpy-redux**: modular cooperation loses to
   integrated capability whenever one system can swallow the task, and the
   2026 Harpy is a single strong long-context model.
3. The checked papers use different historical references. The
   [SwarmWorld v1 bibliography check](LEAD-0007.v1.md) found references to
   stigmergy and no matches for the named blackboard sources. The
   [Blackboard v2 comparison](LEAD-0007.v2.md) shows gains of 2.02–4.52
   percentage points over the highest alternative macro score per model.
   The cost of coordination at an equal total budget remains an open question.
   These checks cover individual paper versions and cannot establish a
   field-wide citation gap.

## the logic chain

The historical work suggests testing the cost of deciding what to do next.
The current papers provide evidence about particular architectures and tasks.
The three-arm trial below suggests a protocol for the next test, with incomplete
cost data and no reliable ranking of the arms.

## Q1 · death certificate (adjudicated)

All arms agree on the three-part compound and on NOT-falsified. The A1/ant-a
ranking disagreement (A1: "ugly" primary; ant-a: timing/efficiency primary)
is adjudicated as **mostly taxonomy, not substance**: both point at the same
1976 event — the elegant architecture matched on accuracy, lost 2–20x on
cost, to a competitor with no architectural principles. C arm adds the
precision that this was a *local* falsification-by-efficiency in the
flagship domain, over-generalized to the paradigm. Ruling for the record:
**cause of death = (1) 1976 flagship cost-loss, (2) mid-80s KS-substrate
loss to learned models, (3) 1990s framing/succession — with (1) written as
"ugly-shaped timing": the wound was cost, the humiliation was losing to
brute force at its own birth event.**

Verified memory-level claims from the queue: opportunistic scheduling
[extract], Grassé 1959 [extract]. Preserved nulls: no ARPA follow-on-funding cancellation found;
no Hearsay-II raw accuracy numbers obtained; "letter of the contract but
not its spirit" quote provenance unknown (HEARSAY, do not cite); the
"computational power / data availability" decline quote is positively
attributed to a Medium piece, NOT Corkill (ant-d's upgrade — never cite it
as Corkill); MAICS-97 authorship (Carver) is extract-level via AAAI
records, flagged unconfirmed by C.

## Q2 · the six walls (compressed transfer table)

1. **Control** — "features responsible for flexibility make effective
   control difficult" (Carver & Lesser 1994). Fifteen years of head-creep:
   Hearsay-II scheduler → HASP → CRYSALIS → DVMT → BB1 (control recursed
   onto its own blackboard) → RESUN. 2026 re-hit: orchestration policy;
   LbMAS already rebuilt "decider, planner, critic, conflict-resolver" in
   prompts.
2. **Deliberation cost** — 2–20x vs Harpy; Corkill's own exit ramp
   (prototype on the blackboard, then "reimplemented without the blackboard
   structure", 1991, extract). 2026 re-hit: token-priced deliberation;
   a successful run may supply a reusable procedure for a recurring task.
3. **Focus/herding** — dedicated attentional theory needed by 1977
   (Hayes-Roth & Lesser). 2026 re-hit: worse — LLM agents also *imitate*
   each other's text; traces lack the credibility ratings Hearsay-II
   hypotheses carried.
4. **Shared-state scaling** — the board becomes the serialization point
   (Decker et al. 1991; Cage/Poligon built for exactly this, speedup
   numbers NOT recovered — null). 2026 re-hit: read-whole-board-per-wake =
   the same bottleneck denominated in tokens.
5. **Engineering cost** — "design choices in a void," no decomposition
   theory (Corkill 1991; Nii Part II). **The one wall LLMs partially
   dissolve** (KS = system prompt) — but the decomposition half stands:
   role-prompt folklore replaced KS folklore.
6. **Evaluation** — near-null, and the absence IS the finding (ant-b): one
   bake-off ever (1976), lost on a metric it hadn't optimized, no
   evaluation culture built; nothing falsifiable defended the paradigm when
   funding moved. Walls trade off: dropping the scheduler buys scaling by
   paying herding; no design in the record dodged both.

## Q3 · revival verdict

**Revival candidate — partial.** Voided: KS cost/capability clause (and
wall 5's authoring half). Standing: per-step cost (strengthened by token
pricing), control (capability-independent), Harpy-redux (strengthened —
long-context absorption). Practical clause, all arms concurring: revive the
*medium and integration* ideas; do NOT revive opportunistic per-event LLM
control without a cheap procedural condition layer; and never spend a swarm
on a task without an argument that it exceeds single-model absorption.
Truth axis: pass. Value axis: pass (live 2026 substrate question). Freedom:
candidate only, unreviewed.

## Q4 · proposed changes to gold-digger (operator decides at gate)

Convergent across arms that could not see each other — the crossing is the
evidence: the head-arm digger argued for the board, the swarm's last ant
argued for the head, the single session argued for both and against itself.

1. **Routing rule replaces architecture identity** (ant-d R1 + Corkill exit
   ramp as revolving door): novel lead-type → swarm (structure discovery);
   recurring lead-type → compiled head+brief pipeline distilled from a
   prior swarm run's board; small task → single session. The board of a
   good swarm run IS the brief-writer's raw material.
2. **Harpy-redux gate check** (ant-c hook, ant-d R2, C independently): no
   multi-agent spend without one line at approval stating why the lead
   exceeds single-session absorption. The honest A/B baseline is C — this
   run built one only because the swarm demanded it.
3. **Shared per-lead board as default for multi-digger leads** (A3 prop 2 —
   from the HEAD arm): `LEAD-ID.board.md`, appended with attribution;
   isolation demoted to a declared experimental mode for controlled
   comparisons. C's knife kept attached: don't let evaluation hygiene
   become the production pattern — that's running the isolated-search
   baseline SwarmWorld beat.
4. **Keep the head dumb and procedural; keep both human gates** (A3 props
   1, 6; ant-d R3): the head has full observability while diggers are
   homogeneous, so 2510.01285's anti-head argument does not yet apply — its
   own stated scope condition is the controller "lacking full
   observability." Switch trigger, concrete: first real digger
   heterogeneity (tool permissions, caches, mixed models). The operator +
   taste file IS the control blackboard; automating it = re-running 1985
   with worse unit economics.
5. **Standing bake-off with declared metric** (ant-d R4): every
   architecture change rides with a same-lead A/B (and a C arm), metric
   declared before running — because wall 6 is the one that kills quietly,
   and 1976 says whoever defines the metric decides which architecture
   survives.
6. **Control-machinery cap** (ant-d R5): track pure-coordination-entries /
   total per swarm run (this run: 25%). Sustained growth = BB1 alarm; the
   fix is compile (rule 1), not govern harder.
7. **Cheap steals**: BB1's auditability — head writes dispatch reasoning
   onto the record so gates can audit *why* a dig was commissioned (C);
   Linda-style content-addressable tripwires on death files — match by
   content, not neighborhood, procedural grep, no model call (A3 prop 3).
8. **Per-lead step/token budget in the runbook** (A3 prop 5): both eras
   testify shared-medium systems die of per-step cost; generalize the
   existing verification-dig cap.

## What one three-arm trial could show

- The assigned briefs covered all assigned questions on the first pass.
- In the shared-board arm, the four questions were already framed before work
  began. One question was picked up only on the second pass. The run tested
  assignment within a predefined problem.
- The single run covered all four questions and found the relative gain in
  the abstract. Other details turned up only in the multi-agent arms.

A single lead, incomplete cost records and unblinded judging prevent a
quantitative conclusion about efficiency. The next test needs a common
budget and a predefined measure of answer quality.

## declared metaphors / smuggling

"Stigmergy" crossing from termites to LLM agents is a declared metaphor
(A3): pheromone decay is not a context window. Tuple spaces and blackboards
cross the border as the *same object* (shared store, read/write semantics).
"Death certificate," "obituary," "Harpy-redux," "the corpse is periodically
exhumed" — declared metaphors throughout. The 1976↔2026 cost rhyme is a
*shape* claim, not an identity claim: instructions-per-second and tokens
are different currencies; no exchange rate is asserted (this find does not
repeat an earlier lead's invented-exchange-rate error).

## nulls preserved (lead-level)

SwarmWorld's bibliography: **read first-hand 2026-09-01 (verification dig
v1, `digs/LEAD-0007.v1.md`)** — zero mentions of blackboard, Hearsay-II,
Hayes-Roth, Erman, Nii, Corkill, or Lesser in the full text or references;
lineage cited is Grassé 1959 / Theraulaz & Bonabeau 1999 / Dorigo 1996.
The citation search is limited to v1. No obituary was found in this search. Cage/Poligon speedup numbers unrecovered. ARPA follow-on
funding: no evidence either way. Hearsay-II KS count and raw accuracy:
unrecovered. Weyns 2007 / TuCSoN uncited by the LLM wave in any snippet
(A3's strongest ignored-prior-art candidate). Publication-trail count
1985–2005: explicitly declined by ant-d (needs a bibliographic database;
snippet counting = fake precision).

## gate verification queue (deduplicated, ranked)

1. ~~SwarmWorld 2608.26081 full text~~ — DONE 2026-09-01, confirmed absent
   (verification dig v1).
2. Corkill 2003 full text — cause-of-death language; can upgrade or
   overturn the certificate and rule 1.
3. [Blackboard v2 checked](LEAD-0007.v2.md). Table 1 and Figure 21 cover
   different samples. An equal-budget single-agent advantage remains untested
   by those results.
4. Corkill 1991 AI Expert PDF — exit-ramp quote verbatim.
5. CMU 1977 SUR summary + Klatt 1977 — the 2–20x figure + follow-on-funding
   fact.
6. Remainder: Carver & Lesser 1994, MAICS-97 authorship, Cage/Poligon
   chapter, Erman et al. 1980, Nii TR, Corkill CV (commercial death date).

## what would change my mind

~~SwarmWorld's bibliography citing Hearsay-II (kills sentence 3's sharpest
clause).~~ Checked 2026-09-01: it does not. Corkill 2003 naming a different terminal cause (rewrites the
certificate). A cost-matched single-agent control inside 2510.01285 showing
the blackboard advantage surviving equal budgets (weakens Harpy-redux). A
C-arm judged at gate as equal-or-better than both multi-agent arms (then
rule 2 hardens from check to default, and this lead's own architecture
spending was the overhead).
