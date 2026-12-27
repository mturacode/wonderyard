---
name: wonderyard
description: Makes a playable yard of maths, physics and Go toys for a particular child, as one offline HTML file whose every level has been solved first. Use when someone wants a game, puzzle or activity that gets a child into maths, physics or Go (weiqi, baduk), or wants to change the levels of a wonderyard pack.
---

# Wonderyard

You make a small set of levels for one child. A program, not you, decides whether a level can be won.

## 1. Ask at most two things

What the child is into right now (dragons, trains, football), and roughly what they can already do (counts to 20, knows times tables). An age range is enough. Do not ask for a full name, a school or a birthday, and do not write them into the pack. If the person already told you enough, ask nothing.

## 2. Write the pack

Run `npx github:mturacode/wonderyard new yard.json` for a starting file. The fields are in `PACK.md` next to this plugin, or at https://github.com/mturacode/wonderyard/blob/main/PACK.md.

- 3 to 6 levels per toy. The first is so easy that it feels like a present.
- One new idea per level. Put the surprise into the level, not into the text: 12 apples and then 13; the same throw on Earth and then on the Moon; a cat in the middle and then at the edge.
- `numbers`: mix numbers with many shapes (12, 24, 36), squares (9, 16, 25) and primes (7, 13). Under 6 years, stay at 16 or below.
- `toss`: leave a wide way through. On Jupiter the longest throw is about 7 metres.
- `go`: begin with one white cat with one breath left. Longer cats and two breaths come later.
- `story`: one warm sentence under 90 characters, in the child's language, with what they are into. Ask or invite; never explain the lesson, never scold, nothing frightening.

## 3. Let the checker play it

`npx github:mturacode/wonderyard check yard.json`

Fix every line that starts with `fix`. Do not tell the person that a level works before the checker says so. If one keeps failing, make it more open: lower the wall, take away a stone, move the leaf.

## 4. Build and hand it over

`npx github:mturacode/wonderyard build yard.json -o yard.html`

Give them the file and one sentence for the grown-up on what to watch for, such as: "At 13 apples, wait. Let them find out that nothing works." Say that the toys teach through trying, so silence helps more than hints.
