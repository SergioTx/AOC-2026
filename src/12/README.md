# --- Day 12: Unfathomable Workshop ---

Full puzzle text: <https://adventofcode.com/2026/day/12>

## Part 1 (summary)

The input describes room types. A room name can be deployed in recursive mode, where it is replaced by a grid of other room names, or mundane mode, where it is replaced by a fixed `5x5` wall-and-floor map.

Start with a recursive deployment of room `T`, perform eight recursive expansions, and then deploy every resulting room in mundane mode. Find the fewest steps from any empty space in the leftmost column to any empty space in the rightmost column. Movement is limited to up, down, left, and right.

### Example

The example begins with the recursive room `T`:

```txt
92tt9
2929t
TTt2T
ttt29
99t9t
```

Room `T` deploys in mundane mode as:

```txt
##.##
##..#
..#..
#...#
##.##
```

After eight recursive expansions and final mundane deployment, the workshop is a `9765625x9765625` grid. The shortest route from any empty space in the leftmost column to any empty space in the rightmost column contains `19472200` steps.
