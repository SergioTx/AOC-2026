# --- Day 6: Obscured Airfield ---

Full puzzle text: <https://adventofcode.com/2026/day/6>

## Part 1 (summary)

The puzzle input describes an undirected graph of connected lights. Each line
contains a light ID, a dash, and a comma-separated list of IDs connected to
that light.

The connections form a large square grid. Find the ID of the light exactly in
the middle of the grid.

### Example

```txt
7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3
```

Visually, the above example unfolds into the following shape:

```txt
4--9--2
|  |  |
1--6--5
|  |  |
3--8--7
```

The grid formed by these connections has light `6` in the exact middle.

The answer is `6`.

## Part 2 (summary)

The grid's orientation is determined by placing lights `1`, `2`, and `3` at
their specified coordinates:

- Light `1`: `(47, 30)`
- Light `2`: `(29, 59)`
- Light `3`: `(56, 35)`

After flipping and rotating the grid to match those positions, find the
coordinates of light `2026`.

### Example

Using the same example grid, place light `1` at `(11, 20)`, light `2` at
`(10, 22)`, and light `3` at `(12, 20)`. Light `7` ends up at `(12, 22)`.
