# --- Day 2: Fulminating Farmland ---

Full puzzle text: <https://adventofcode.com/2026/day/2>

## Part 1 (summary)

A robot moves along an endless line of waypoints whose colors cycle through
`r`, `o`, `y`, `g`, `b`, `v` and then repeat. It starts on a red waypoint.

The puzzle input is the robot's program: a string of color letters. For each
letter the robot advances to the next waypoint of that color ahead of it. The
move is always at least 1, so asking for the color it is already standing on
costs a full cycle of 6.

The answer is the total distance travelled.

### Examples

| Program  | Distance |
| -------- | -------- |
| `obbvb`  | 16       |
| `roygbv` | 11       |
| `vbgyor` | 30       |
| `vvvvvv` | 35       |

`obbvb` breaks down as 1 + 3 + 6 + 1 + 5.

## Part 2 (summary)

The letters of the program may now be reordered, but not added or removed.
Build the new order greedily: at every step, out of the letters still unused,
pick the one that makes the robot travel furthest from where it currently is.

The answer is the total distance travelled by that rearranged program, again
starting on red.

### Examples

| Program              | Distance |
| -------------------- | -------- |
| `rybryb`             | 32       |
| `vrvbvg`             | 33       |
| `groovyyoyo`         | 55       |
| `roygbvroygbvroygbv` | 103      |

`rybryb` becomes `rrbbyy` (6 + 6 + 4 + 6 + 4 + 6) and `vrvbvg` becomes
`rvvvbg`.
