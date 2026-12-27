<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/banner-dark.svg">
    <img src="docs/banner-light.svg" alt="wonderyard: toys that turn into maths, physics and Go" width="100%">
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-2b50d8?style=flat-square" alt="MIT license">
  <img src="https://img.shields.io/badge/dependencies-0-218a56?style=flat-square" alt="No dependencies">
  <img src="https://img.shields.io/badge/node-20%2B-2b50d8?style=flat-square" alt="Node 20 or newer">
</p>

<p align="center"><a href="README.zh-CN.md">简体中文</a> · <a href="#play">Play</a> · <a href="#make-your-own">Make your own</a> · <a href="#why-it-can-always-be-won">Why it can always be won</a> · <a href="#limits">Limits</a></p>

A yard with three toys. Nobody tells the child that it is maths. Make your own levels, for one child, around what they love today. A solver plays every level first.

<p align="center"><img src="docs/yard.png" alt="A yard with an apple tree, a frog jumping over a pond, and cats sitting on a Go board" width="820"></p>

## Play

[Open the yard](https://mturacode.github.io/wonderyard/). It works on a phone, needs no account, and speaks English, 中文 and Türkçe. It can read the levels aloud for children who can't read yet.

| Toy | What the child does | What turns up on its own |
|---|---|---|
| **Apple rows** | Lays 12 apples so that every row is full, then claims "I found them all!" | Multiplication, squares. And 13, where nothing works: primes |
| **Frog throw** | Pulls a frog back and lets go. Old throws stay in the sky | Parabolas, and what gravity does on the Moon and on Jupiter |
| **Cat stones** | Catches the white cat by closing its last breath | Capture Go, the way many children meet Go (围棋, 바둑), and reading ahead |

After the puzzles there is a whole game against a sleepy, an awake or a clever cat.

## Make your own

**In the browser:** press *Make your own*, build a level by hand, name the frog and choose its colour. Share the yard as a piece of text.

**With your agent:**

```sh
# Claude Code, typed as messages
/plugin marketplace add mturacode/wonderyard
/plugin install wonderyard@wonderyard

# Codex
codex plugin marketplace add mturacode/wonderyard
codex plugin add wonderyard@wonderyard
```

> Make a yard for a 6 year old who loves dragons.

It writes the levels, lets the checker play them, repairs what can't be won, and gives you one HTML file. It works offline, so it also works in a car.

**By hand:** a yard is one small JSON file, described in [PACK.md](PACK.md). There is an example in [packs/dragons.json](packs/dragons.json).

```sh
npx github:mturacode/wonderyard new yard.json
npx github:mturacode/wonderyard check yard.json
npx github:mturacode/wonderyard build yard.json -o yard.html
```

## Why it can always be won

A level that can't be won teaches a child that they are bad at this. So nothing gets in untested, whether you, a friend or a model wrote it:

- **Frog:** 1,475 throws on each planet. At least 3 must land, so it never hangs on one lucky throw.
- **Cats:** every answer White has, up to three moves deep. *Help me* always shows a move that still wins.
- **Apples:** every number works. That is the point.

It caught me too: one of my own first six Go levels could not be won.

## For the grown-up beside the child

Say little. At 13 apples, wait. The "oh!" belongs to them.

There are no points, no timer, no streaks and no ads. Progress stays in the browser.

## Limits

- I have not tested it with a class of children. If you do, I would love to hear what they did.
- Cat stones is Capture Go: the first catch wins. Territory, ko and the full game come later, with a real board and a person.
- The clever cat is clever for a beginner. It is no Go engine.
- The frog flies without air. Real frogs don't like being thrown.

MIT
