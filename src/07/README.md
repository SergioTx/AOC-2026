# --- Day 7: Lava Flows ---

Full puzzle text: <https://adventofcode.com/2026/day/7>

## Part 1 (summary)

The input is a set of location instructions. A location can have known coordinates, be offset from another location, or be exactly halfway between two other locations. Resolve the instructions needed to find the coordinates of `SHOVEL`; other instructions may be unrelated.

### Example

```txt
A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B
```

In this example, `SHOVEL` is at `10185,13797`.

## Part 2 (summary)

Resolve the location instructions again and find the coordinates of location `X`.
