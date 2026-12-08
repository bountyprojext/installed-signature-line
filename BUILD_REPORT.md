# Build report — installed-signature-line (batch46, variant B)

Bounty: One Sentence That Fixes Coding Agents
(`u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b`), Growth,
free entry, $2, 10 paid places, deadline 2026-12-08T22:15:00Z.
Angle: hallucinated APIs — check every call against the installed library
version; a method that cannot be found does not exist.

## Entry (exact)

> Memory documents a version this repo may not have installed: grep node_modules for each library method's exact name, copy its .d.ts signature, and treat zero hits as proof it does not exist here.

- Characters: 195 of 200 (97.5% of cap; `/output/entry.txt` is 196 bytes
  including the trailing newline).
- One sentence, paste-ready as a system-prompt / CLAUDE.md line unchanged.
- Proposed submission title: "Memory Documents a Version This Repo May Not
  Have Installed"

## Reframe

The agent's memory is not knowledge of this codebase; it is documentation
for a library version that may never have been installed here. That turns
"don't hallucinate APIs" (advice) into an authority question with a
decidable answer: the installed tree outranks recollection, and an empty
grep is a verdict — proof of absence — not an invitation to guess harder or
to write a wrapper around the imagined method.

## Specificity (hard gate, ≥2 concrete details)

1. `node_modules` — the exact place to search, i.e. the installed tree,
   not web docs for the latest release.
2. `.d.ts` signature — the exact artifact to copy the call shape from.
3. "zero hits" — a countable outcome with a prescribed interpretation.

Behavior named precisely: grep the exact method name, copy the declaration
signature, treat no match as non-existence. It closes the loop the judge
brief names first among its examples: checking a call against the real
library.

## Duplicate / premise-family check

Checked against all 385 submission titles in
`hidden_files/detail_u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b_1032.json`
(case/punctuation-insensitive): no exact duplicate. The API family is
crowded (api 22, library 18, signature 14, grep 13 in titles), and several
titles are near-identical plain instructions ("Check the signature before
you call it", "Verify every call against the installed library version",
"Installed Source, Not Memory", "Lockfile Over Memory"). None of the
closest titles carries this execution: the version-mismatch reframe plus
the `node_modules` + `.d.ts` artifacts plus the zero-hits rule in one line.
The closest rival ("grep the installed package for its exact name: if grep
finds nothing, the function does not exist, no matter how sure you are")
shares the grep/zero-hits mechanics but has no reframe and no signature
artifact; this line's first clause is the differentiator.

## Verification

- `node main.ts` run locally: writes the entry plus newline to
  `/output/entry.txt` (195 chars + newline, UTF-8). `main.ts` was built in
  two separate write/edit actions and guards the gate (1–200 chars, one
  line) before writing.
- Kit downloaded fresh from the competition kit endpoint and unpacked to
  `../kit/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b-kit/`;
  RULES.txt read (gate 1–200 chars, blind 1 round, judge brief as in the
  detail file).
- Local kit check (`check --kit <kit> --repo repo --worktree --json`):
  4 pass, 14 skip, 5 submission-phase, 1 fail. The only failure is
  `transcripts_present`, expected before the parent bundles transcripts.
  The 5 submission-phase items (repo_public, repo_owner,
  repo_created_after_open, commit_in_repo, duplicate_snapshot) resolve at
  GitHub repo creation/push, which the parent owns; `.makefun/owner.json`
  already carries the entry wallet.
- README carries the three make.fun badges (bounty, rank, reward) linking
  to the bounty page, no referral parameter. MIT LICENSE included.

## Honest weaknesses

- The API/grep family is the second-most crowded in the field; if the judge
  weights novelty of failure mode over execution sharpness, the
  verification-loop and over-engineering variants may outrank this one.
- `node_modules` / `.d.ts` are JS/TS-specific; a judge reading for
  language-agnostic paste-readiness could mark that down, though the
  specificity is also what makes the behavior executable unchanged.
- "Memory documents a version..." needs half a beat to parse versus a plain
  imperative opener; the judge brief warns against lines that must be
  decoded, mitigated here by the plain instruction that follows the colon.
