# --- Day 8: Word Pass ---

Full puzzle text: <https://adventofcode.com/2026/day/8>

## Part 1 (summary)

Start with the seed string. On step `N`, take `N` letters beginning at the `N`th letter of the current string, reverse them, and append them. Continue until the string contains the requested password, then read the range identified by the password start and length.

### Example

```txt
Seed: abcde
Password start: 60
Password length: 8
```

The password is `dceacbed`.
