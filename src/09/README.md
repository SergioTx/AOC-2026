# --- Day 9: Peaceful Parlor ---

Full puzzle text: <https://adventofcode.com/2026/day/9>

## Part 1 (summary)

The input is a grid describing traces on a damaged mainboard. `#` marks an obstruction, `.` a damaged trace, and the other symbols are straight or corner-shaped traces. Each trace connects in exactly two directions, allowing the shapes of some damaged traces to be deduced from their neighbors.

For each known or deduced trace, multiply its base print time by its position factor: `1` plus its row index (counting from zero) plus `1000` times its column index (also counting from zero). Sum these print times; exclude obstructions and traces that cannot be deduced.

### Example

```txt
F-7
|#|
L-J
```

This board takes `50104` microseconds to print.
