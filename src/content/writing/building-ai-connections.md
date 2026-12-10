---
title: 'Sunday Brunch, Mode Collapse, and Building an AI Connections Game'
date: '2026-12-10'
summary: "How tearing through the NYT Connections archive turned into a full-stack Gemini web app, and what actually worked (and didn't) when pushing LLMs past repetitive puzzle categories."
tags: ['LLMs', 'Applied AI', 'Full-Stack', 'GCP']
readTime: '6 min read'
published: true
---

I got into New York Times games as a way to pass spare minutes here and there that still felt remotely defensible as a character-building activity. Eventually I showed _Connections_ to my girlfriend. She got hooked almost immediately, and before long we had a Sunday ritual: grab brunch, order mimosas, and work through puzzles together.

The problem was pace. Over a handful of Sundays we tore through years of the official backlog and suddenly found ourselves out of puzzles. Rather than accept defeat and wait 24 hours between games, I started building an on-demand web app that generates AI-authored _Connections_ boards whenever the official archive runs dry.

The app is live at [connections.walkernr.com](https://connections.walkernr.com/) (gated by a simple Google Sign-In allowlist with an in-app access request button) and the full source is on [GitHub](https://github.com/walkernr/connections). Building it turned out to be a surprisingly informative little laboratory for LLM mode collapse, tokenization limits, and keeping a hobby cloud deployment near zero fixed cost.

## Version 1 and the mode-collapse wall

The first deployed version was completely ephemeral: a single-page web app with a small settings menu, a generate button, and a board. No database, no accounts, no archive. Play a puzzle, close the tab, and it was gone.

Right away, the generator ran into a classic LLM failure mode. Getting the _exact_ same puzzle twice was rare, so on paper the output looked unique. In practice, categories collapsed rapidly onto a small handful of model favorites. If you played a few rounds in a row, you kept running into variations of "words that sound like letters" (`EYE`, `TEA`, `QUEUE`) or "things with teeth" (`COMB`, `SAW`, `COG`). There was enough category overlap that repeated play stopped feeling like puzzle solving and started feeling like pattern matching the model's defaults.

Two observations stood out as I iterated on models and settings:

1. **Upgrading models shifted the attractors without fixing overlap.** Moving across model generations did not eliminate repetition; it mostly swapped in a new set of favorite categories. When I moved to the Gemini 3 series, for instance, the generator suddenly developed a noticeable fondness for fabric types while keeping the same overall tendency to repeat itself.
2. **Cranking up thinking levels did not move diversity much.** Giving the model more internal reasoning tokens did not reliably pull it out of its preferred semantic grooves or make the puzzles noticeably fresher.

## Where tokenization bites (and putting `explanation` first)

While repetition hurt replayability, the most consistent source of _actual broken puzzles_ came down to sub-word categorical features. This is not surprising once you remember how sub-word tokenization works: unless a word's spelling or phonetic decomposition is strongly memorized, models struggle to analyze words by their letters rather than their meanings.

In playtesting, that produced categories like "homophones of animals" where the tiles were literally just the animals, false claims about what words started or ended with, and broken anagrams. Backing away from those categories was honestly a little sad, because switching mental gears from semantic links to word composition is half the fun of a good purple category in _Connections_. Still, unreliable wordplay breaks trust faster than anything else in a puzzle game.

One structural trick that _did_ noticeably tighten category coherence was controlling field generation order in the structured output schema. Using Vertex AI's `property_ordering`, the generator emits `explanation` _before_ `entries`:

```python
connection_schema = Schema(
    type=Type.OBJECT,
    properties={
        "difficulty": Schema(
            type=Type.STRING,
            enum=["STRAIGHTFORWARD", "CHALLENGING", "SUBTLE", "TRICKY"],
        ),
        "description": Schema(type=Type.STRING),
        "explanation": Schema(
            type=Type.STRING,
            description=(
                "A concise 1-2 sentence explanation of how the entries satisfy the category. "
                "For wordplay, fill-in-the-blank, or trivia, explicitly show how each entry fits."
            ),
        ),
        "entries": Schema(type=Type.ARRAY, items=Schema(type=Type.STRING)),
    },
    required=["difficulty", "description", "explanation", "entries"],
    property_ordering=["difficulty", "description", "explanation", "entries"],
)
```

Forcing the model to articulate why the four entries fit together before finalizing the tile list catches shaky links early, and the exact same field doubles as a clean tap-to-expand explanation on solved categories in the UI. Combined with deterministic post-generation checks (exact tile counts, zero duplicate entries, four distinct difficulties) and a retry-with-feedback loop streamed to the browser over server-sent events, malformed boards became rare.

## The friend who wanted his stats

Early on, I had vaguely planned to add a database eventually, mostly as a someday-maybe item. What actually pushed me back into the codebase was a conversation with a friend who had been playing the app.

He asked whether I could see his activity on it. I immediately assumed he was asking out of privacy concern, so I reassured him that everything was ephemeral and I was not logging anything. It turned out he did not care about privacy at all; he felt like he was crushing the puzzles and wanted to see his stats.

That was a good enough reason to add persistence. I picked **Firestore** because it was cheap, low-friction, and fit cleanly inside GCP's free tier, then built out player statistics, per-player game statuses, and a paginated puzzle archive.

## Diversity ideas that sounded better than they worked

Before landing on something that actually fixed category repetition, I tried (or deliberately passed on) several ideas that looked promising on paper:

- **Random few-shot examples (ICL):** My first attempt was sampling random real NYT puzzles into the system prompt as in-context examples to nudge generation in different directions. It helped slightly, but not enough to make multi-puzzle sessions feel genuinely varied.
- **Semantic vector-store rejection (intentionally skipped):** Once Firestore was in place, I considered embedding every historical category and rejecting new candidates whose cosine similarity exceeded a threshold. On pre-Gemini-3 models, generation was already uncomfortably slow (especially when validation retries kicked in), so adding embedding comparisons and extra rejection cycles would have made wait times painful. I never built it.
- **User-submitted custom themes:** Letting players type in a desired theme doubled as a fun UX personalization feature. Ironically, it made diversity _worse_ in practice, because humans tend to repeat themes too.
- **Google Search grounding:** I hoped live search results would introduce temporally dynamic topics and push the generator out of its rut. Empirically, it barely moved general diversity. It _did_ help modestly on niche, domain-specific custom themes, so I kept both custom themes and search grounding as optional toggles.

## What actually moved the needle: push forward, push away

In the end, the database _did_ solve the diversity problem, just without the heavy machinery of a global vector store and rejection loop. The trick that actually made puzzles feel consistently fresh was combining two lightweight forces: **pushing forward** with random inspiration and **pushing away** from recent repetition.

1. **Push forward with seed-word sparks:** Beyond sampling few-shot puzzle examples, the generator pulls a small random set of seed words from the real NYT archive vocabulary and offers them as optional creative sparks. The prompt explicitly tells the model to weave one or two in (or treat them as loose conceptual springboards) only if they fit naturally, never forcing an awkward category.
2. **Push away with a rolling taboo list:** Firestore tracks a rolling window of recently generated unthemed categories, which get injected into the prompt as categories to avoid reusing or closely paraphrasing. Custom-themed games stay out of that shared pool so niche requests do not pollute everyone else's unthemed runs.

Together, those two nudges moved the generated games into a genuinely fun, replayable spot without adding noticeable latency. There is still room to refine the mechanism: the temporal length of the taboo list will probably need tuning to match human memory, and making the taboo list player-specific (keyed to puzzles _that_ player has already finished, rather than global completions) is a natural next step.

## Keeping the stack clean and near $0/mo fixed

Along the way, the codebase grew from a quick prototype into a tidy full-stack reference build: a Python 3.13 and FastAPI backend organized as a `uv` workspace, a SvelteKit 3 + Tailwind CSS v4 + Material 3 frontend (sharing the same four Garnet, Terracotta, Indigo, and Sage tonal palettes as this site), Firestore persistence, and Gemini 4 on Vertex AI.

Everything compiles into a single multi-stage Docker container deployed to a scale-to-zero GCP Cloud Run service. Authentication runs through fail-closed Google Sign-In backed by a Firestore allowlist, complete with an in-app access-request card, one-click admin approval, and optional webhook alerts. Aside from negligible per-puzzle Vertex AI inference costs, the fixed hosting bill sits right around zero.

## Where it landed

To be completely honest, my girlfriend and I still prefer the real New York Times version of _Connections_. We play with a bit less frantic Sunday urgency these days, so we usually have a small backlog of official puzzles waiting when the mood strikes.

Even so, this app has turned into an increasingly competent on-demand, text-only stand-in (with none of the strange image-tile puzzles). More than the technical pieces, there is something genuinely satisfying about having a working artifact from those mimosa-soaked Sundays that chewed through years of backlog. It is one of the first times I have used my background in AI, problem solving, and software engineering to build a simple, fun tool for someone other than myself that friends outside of tech can actually play and enjoy. I will definitely be keeping an eye out for more opportunities like that.
