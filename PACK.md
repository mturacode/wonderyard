# What a pack looks like

A pack is one JSON file. Every part is optional, but there must be at least one level.

```json
{
  "title": "Ada's yard",
  "lang": "en",
  "hero": { "name": "Moss", "color": "#58b368" },
  "numbers": [{ "n": 12, "story": "12 is a friendly number." }],
  "toss": [{ "planet": "moon", "from": [2, 0.6], "goal": [12, 0.7], "walls": [[7, 0, 1, 2]], "stars": [[7.5, 3.6]], "story": "Over the wall!" }],
  "go": [{ "size": 5, "black": [[1, 2], [2, 1], [3, 2]], "white": [[2, 2]], "story": "One breath left." }]
}
```

`lang` is `en`, `zh` or `tr`. `story` is a text, or one text for each language: `{ "en": "…", "zh": "…", "tr": "…" }`. `{name}` in a story becomes the hero's name.

| Toy | Field | Meaning |
| --- | --- | --- |
| `numbers` | `n` | 2 to 60 apples. The child finds every full rectangle. |
| `toss` | `planet` | `earth` (9.81 m/s²), `moon` (1.62), `jupiter` (24.79), or `any`: the child chooses |
| | `from`, `goal` | Points in a yard 16 wide and 9 high. `y` goes up, the ground is 0. |
| | `walls` | Up to 12 of `[x, y, width, height]` |
| | `stars` | Up to 5 points to fly through. They are extra: the leaf is what counts. |
| `go` | `size` | 5, 6 or 7 |
| | `black`, `white` | Points `[x, y]`, counted from 0, `y` goes down. Black moves first. |

## When does a level pass?

- **toss**: the checker tries 1,475 throws on each planet (every 3 degrees, every half metre per second). At least 3 must reach the leaf, so a level never hangs on one lucky throw.
- **go**: the checker searches every defence. Black must be able to catch a white group within three moves.
- **numbers**: every whole number from 2 to 60 works. Primes are the fun ones.
