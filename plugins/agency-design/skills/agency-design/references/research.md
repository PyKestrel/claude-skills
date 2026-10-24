# Research and validation

Read this when the work needs evidence: planning research, choosing a method, writing an interview guide or test tasks, synthesising findings, mapping flows or journeys, or defining success metrics. Most of it comes from Clay's UX Guide (clay.global/blog/ux-guide), with Cuberto's points marked.

## Contents

1. Start from the decision
2. Pick the method from the question
3. Interviews
4. Usability tests
5. Desirability and visual direction tests
6. User flows
7. Journey maps and personas
8. Metrics
9. Behaviour data
10. A/B tests
11. AI in research
12. The five-day sprint

## 1. Start from the decision

- **Every artifact names the decision it changes.** A research plan fits on one page: the research question, the topics, and the decision it informs. If nobody can name the decision, the study isn't ready. Clay calls six artifacts before one build decision "performing design".
- **Choose the method from the uncertainty you are removing.** Three axes:
  - qualitative (finds the problem) vs quantitative (proves how widespread it is);
  - attitudinal (what people say) vs behavioural (what they do);
  - generative (shapes what to build, early) vs evaluative (tests what you built, later). Running evaluative research on a generative question polishes a wrong idea.
- **When what people say and what they do disagree, trust what they do.** Pair every attitudinal method with a behavioural one before acting on a surprise.
- **Analytics detects; qualitative explains.** A drop-off, rage click or A/B win tells you where to look. A session or interview tells you why. Don't generalise a win you can't explain.
- **Write success down first:** one primary outcome metric, a few supporting metrics, and the qualitative signals that explain them. Take a baseline before any change.

## 2. Pick the method from the question

| Question | Method | Sample |
|---|---|---|
| Why do they do this? What do they need? | Semi-structured interviews | 9–17 per segment to saturation. In practice book 6–8 and stop when 2–3 sessions in a row add nothing new |
| Where do people get stuck? | Moderated usability test | 5 per audience; 3–4 per extra segment |
| How common is this? | Survey | 100+; under 10 minutes; pilot with 5–10 |
| How do people group our content? | Open card sort (early) | 15 per group (15–30) |
| Can they find things in our structure? | Tree test (later, text only) | 30–50; 40–60 if you need statistics. Sessions 10–15 min |
| Can they find the entry point? | First-click test | 20+ |
| Does the visual language land? | Desirability test | 15–20 (5–8 per segment for qualitative) |
| Which version converts better? | A/B test | Sized by statistical power; a few thousand conversions per variant |
| Where does attention land? | Eye tracking | 39 for stable heatmaps |
| Fast expert first pass | Heuristic evaluation | 3–5 experts, 1–2 days; confirm with users after |
| Group vocabulary and first reactions | Focus group | 6–8; never for usability |

- **Sequence by stage.** Early: interviews, diary studies, ethnography, open card sort. Middle: heuristic review, then tree test, then prototype test, then usability test. Late or after launch: surveys, analytics, A/B. Loop back to qualitative whenever a number raises a "why".
- **Iterate small.** Five users is the best benefit-to-cost ratio for qualitative usability testing of one homogeneous audience, not a rule for every method. Budget for 15 users as three rounds of five. Five per sprint beats twenty per quarter.
- **Recruit on behaviour, not demographics.** Screen on a verifiable recent action ("submitted an expense report in the last 30 days?"), include disqualifying options, hide the study's purpose, and add one open question to catch professional testers. In B2B, the buyer, the admin and the daily user are different people; recruit and size each role separately.

## 3. Interviews

- **Never ask "would you use this?"** It asks people to predict the future. Ask about a specific recent instance, actions before opinions, and reuse their own words in follow-ups.
- **Question rewrites:**
  - "Would you use auto-categorise?" becomes "How do you categorise today? Walk me through the last batch."
  - "Don't you find the dashboard confusing?" becomes "Walk me through what you look at."
  - "What features do you want?" becomes "What did you try to do recently that the product didn't support?"
  - "Is price important?" becomes "How did you choose your current tool, and what else did you consider?"
- **45-minute guide:** intro and consent (3 min: general purpose, recording consent, no wrong answers, say you didn't design it); warm-up (5: role, typical day); core topics (25: 3–4 topics, each with one opener and 2–3 probes, broad to narrow); optional concept reaction (5, only after unprompted behaviour is captured); wrap-up (5: what should I have asked, their questions, incentive). Pilot with a colleague and revise.
- **Probes:** "tell me more", "what happened next", "why do you think that is". If an answer sounds rehearsed, ask for a specific example. Wait a few seconds after each answer.
- **Roles:** a separate moderator and note-taker; observers muted and sending questions privately. Debrief for 10–15 minutes right after each session.
- **Analysis:** transcribe (spot-check names and terms), code with labels taken from the data, affinity-map as a team, name themes and note which segments they come from, then write each insight as **observation + reason + implication**, linked to a decision (backlog item, design change, further research). Share a one-page summary with 5–6 insights and a short highlight reel. "7 of 10" sizes a theme; it isn't statistically representative.

## 4. Usability tests

- **What a test can show:** where navigation breaks, misread labels, wrong mental models, hesitation, unrecoverable errors. What it can't: desirability, willingness to pay, feature priority. A clean test proves only that the buttons work.
- **Writing tasks:** describe outcomes, never steps; strip every product noun you want to test; give a reason ("You're meeting a vegetarian friend on Friday; sort out dinner" rather than "book a table"). Put the task tied to the decision first, because effort fades by task five.
- **Moderated vs unmoderated:** moderated buys the follow-up question and suits exploratory work and unfamiliar audiences. Unmoderated buys volume and real devices, and suits validation and benchmarking with airtight tasks, under 20 minutes. Never unmoderated for real accounts or money.
- **In the session:** "we're testing the product, not you"; think-aloud, then silence; count to ten before helping; watch hesitation more than failure (the pause before a correct click is a near-miss); keep behaviour notes apart from opinion notes and discount suggestions. Always pilot: every plan has one broken task.
- **Findings to fixes:** triage by severity, not frequency (one person who abandons outranks three of five who recovered). Score each finding: how many hit it, how badly it blocks, whether they recovered unaided. Every finding gets an owner, a date, a proposed fix and a clip or quote. Retest every fix. The report is the ranked findings; skip the methodology appendix.
- **Wireframe and prototype tests:** ready to test means a user can attempt the task and their behaviour will tell you something. Test mobile prototypes on a real phone, never a desktop browser. Guerrilla tests (about 5 minutes per person in a café) aren't significant but surface what you stopped seeing.
- Cuberto's evidence for staying conventional where it costs: a creative multi-field form got 0 of 10 correct completions; the standard version got 10 of 10.

## 5. Desirability and visual direction tests

- Desirability measures the emotional response to look and feel; usability measures whether it works. Run both; neither replaces the other. Visual appeal is judged in about 50 ms.
- **Test against a named emotional target,** not "does it look good". Clay's Streetbeat rebrand validated confidence, clarity and technical credibility before locking the direction.
- **Preference questions are specific and neutral:** "Which icon best represents an incoming message?", "Which feels more trustworthy?", "Which is easiest to read at a glance?", never "Which do you prefer?"
- **Methods:** Microsoft Product Reaction Cards (118 words, 60% positive and 40% negative; participants pick 5 and explain each, and the explanation is the value); semantic differential scales (attractive–unattractive, modern–dated); brand-quality card sorts; preference tests before build, A/B after launch.
- Cheapest version: five representative users, a card exercise at the end of an existing session, and a few open questions. Save standalone studies for high-risk calls such as a rebrand or pricing page. Repeat periodically, because competitors reset the baseline.

## 6. User flows

- **A flow is steps plus branch points plus the system's response at each step.** Without the system responses it is a wish list of screens.
- **Map a flow when** it branches (account state, permission, prior behaviour), errors are expensive (payment, ID verification, deletion), it crosses teams (marketing page, product, email), or it already underperforms. **Skip it** for linear, reversible interactions (a toggle, a filter): write the behaviour into the ticket.
- **Build steps:**
  1. Write the goal as one sentence in the user's words ("cancel without talking to anyone"). One goal per flow.
  2. List every real entry point (search, push, receipt email, ad deep link). A homepage-only flow breaks for the majority who never see the homepage.
  3. At each decision diamond, ask what the system knows and what the user must supply. Label every arrow out of a diamond; an unlabelled branch is an undecided decision.
  4. For each step, map the unhappy path: invalid input, system failure or timeout, the user leaving and returning 20 minutes later. A dead-end error is worse than none.
  5. Give every node an analytics event name, so the funnel and the diagram share a vocabulary.
- **Flow shapes and how each fails:** linear (too many steps; ask which step you can delete), branching (one branch invisible or half-designed, usually the returning user), looping (no visible exit or progress signal), multi-entry (re-asking what the entry already said).
- Map cancellation and offboarding with the same care as signup.
- Product and engineering sign off a flow; unsigned, it's documentation rather than an agreement. A simple flow takes 2–4 hours including review.
- Make critical paths agent-readable too: explicit text state where a decision relies on visual inference, direct URLs to key steps, success and failure expressed in the DOM rather than only in animation.

## 7. Journey maps and personas

- **A journey map is evidence for a decision, not a deliverable.** Choose the type by the decision: current-state (quick wins, onboarding new team members), future-state (redesigns and vision), day-in-the-life (competing attention), service blueprint (when the fix is an operational process, not a screen).
- **Rules:** one persona per map; 5–7 stages with 3–5 touchpoints each; at each touchpoint capture thinking, feeling and doing with real quotes; synthesise before visualising; prioritise where high emotion meets a decision point; validate against analytics and against what sales and support hear; one named owner and a quarterly review.
- **Trust-heavy domains (fintech, crypto):** design around the commitment moments (identity verification, seed phrase, transaction approval). Make each regulated step feel like protection. Clay's Lulo Bank, Nuant and Discover work follow this pattern.
- **Personas:** 2–4 at most, starting with 1–2 primary, clustered by goals and behaviour rather than demographics, built from interviews, support tickets and analytics. The primary persona is the tiebreaker in prioritisation. Proto-personas built from assumptions must be validated quickly. Add daily-life scenarios, because scenarios turn profiles into flows.

## 8. Metrics

- **Families:** quantitative (task completion, time on task, error rate), behavioural (clicks, drop-off, scroll depth), attitudinal (satisfaction, recommendation), qualitative (why).
- **Formulas:**
  - NPS: 0–10 scale; promoters 9–10, passives 7–8, detractors 0–6; NPS = % promoters − % detractors. Above 30 is strong.
  - SEQ: one question after each task, 1 (very difficult) to 7 (very easy).
  - CES: 1–7 effort scale; state the direction, because sources differ.
  - Conversion = conversions ÷ visitors × 100. Churn = customers lost ÷ customers at start × 100. Retention = active users remaining ÷ total × 100. Error rate = errors ÷ attempts × 100.
  - Google HEART: happiness, engagement, adoption, retention, task success.
- **Reading them:** time on page is ambiguous (engagement or confusion), so read it with bounce, clicks and scroll depth. Healthy scroll depth on engaged long-form is 60–80%; below 40% signals a structural problem. Never rely on one metric.
- **Ship an instrumentation plan with the product:** what to measure on day one, how to detect confusion or failure, and how feedback reaches the next iteration. Cuberto measures a redesign against the goals set in discovery (conversions, lead quality, organic visibility, load performance, behaviour, CMS workflow efficiency).

## 9. Behaviour data

Look for repeatable patterns, not single clicks. Each friction signature has a usual cause:
- **Rage clicks:** a broken interaction or unclear UI.
- **Dead clicks:** something looks interactive but isn't; fix the affordance or make it work.
- **Backtracking between steps:** users can't find what they need; check the IA and labels.
- **Form abandonment:** too much effort, uncertainty, or an unexpected requirement.
- **Scroll drop-off before the key content or CTA:** value isn't clear early, or the page feels too long.
- **Repeated search or filter changes:** unclear labels, or results that don't match intent.

Navigation health signals: sessions that click through many items without landing anywhere, repeated returns to home, and searches for things the nav should make findable.

## 10. A/B tests

- Use a split test for totally different versions and an A/B test for one element of the same page.
- Before testing, answer: what and why, the single primary KPI, duration, sample size, how seasonality and promotions are handled, which segments, and what happens after.
- Don't test without a written hypothesis, copy another site's winning test, change many variables at once, stop before significance, or compare unequal periods.
- SEO safety: no cloaking, `rel="canonical"` on variant URLs, and a 302 (never 301) redirect to a variant.
- Small or early-stage teams learn more from qualitative usability tests than from underpowered A/B tests. Below a few thousand conversions per variant, the result is noise.

## 11. AI in research

- Use AI behind the research: transcription, translation, first-pass tagging, clustering, summaries, screener drafts, piloting task wording. Treat every output as a junior's first draft; it misses sarcasm, merges codes and misattributes quotes.
- Never treat synthetic users as evidence. Studies found their answers shallow, agreeable and idealised. Use them only upstream, for hypotheses.
- Generated layouts converge on the same patterns. If the work looks like everyone else's, the tool is designing.

## 12. The five-day sprint

Clay runs a five-day sprint for a one-line idea that might become a product, a pivot, or confirming a top-line feature before any code:
- Monday: understand the challenge and map the journey.
- Tuesday: sketch many ideas.
- Wednesday: decide on the strongest concept.
- Thursday: build a realistic prototype.
- Friday: test it with real users.

The output is a tested prototype plus a build, refine or discard decision. Sketch instead of debating.
