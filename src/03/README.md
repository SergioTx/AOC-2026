# --- Day 3: Foggy Forest ---

Full puzzle text: <https://adventofcode.com/2026/day/3>

## Part 1 (summary)

The puzzle input is a grid map where `#` is a tree and `.` is empty ground.

Count the squares whose four corners are all trees, considering only squares
aligned with the grid (sides parallel to the rows and columns). Squares of any
size count, and the same tree can be a corner of several squares.

### Examples

Expected count: `1`

```txt
#...#
.....
.....
.....
#...#
```

```txt
.#..#
.....
.....
.#..#
.....
```

```txt
.....
.....
.##..
.##..
.....
```

```txt
#.###
.##.#
##.##
.#.#.
.##.#
```

Expected count: `2`

```txt
#..#
.##.
.##.
#..#
```

```txt
#...#
.....
..#.#
.....
#.#.#
```

```txt
#...#..
.......
..#...#
.......
#...#..
.......
..#...#
```

```txt
.##..
.##.#
.....
#.##.
..##.
```

Expected count: `5` (four small squares plus one large one)

```txt
#.#.#
.....
#.#.#
.....
#.#.#
```

Expected count: `30`

```txt
#####
#####
#####
#####
#####
```

## Part 2 (summary)

Squares no longer have to be aligned with the grid: count every set of four
trees that forms the corners of a square at any rotation. Grid-aligned squares
still count.

### Examples

Expected count: `1`

```txt
#...#
.....
.....
.....
#...#
```

```txt
.#...
....#
.....
#....
...#.
```

```txt
..#..
.....
#...#
.....
..#..
```

```txt
....#..
.......
#......
.......
......#
.......
..#....
```

Expected count: `6` (four small squares, one medium, one large)

```txt
#..#..#
.......
.......
#..#..#
.......
.......
#..#..#
```

```txt
..#....
....#..
.#....#
...#...
#....#.
..#....
....#..
```

Expected count: `5`

```txt
#.###
.##.#
##.##
.#.#.
.##.#
```

Expected count: `196`

```txt
#######
#######
#######
#######
#######
#######
#######
```
