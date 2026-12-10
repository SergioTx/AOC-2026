# --- Day 10: Icy Expanse ---

Full puzzle text: <https://adventofcode.com/2026/day/10>

## Part 1 (summary)

The puzzle input contains one or more regions separated by blank lines. Each region is a grid made of paths (`.`), crystals (`#`), robots (`@`), and shelters (`S`). Robots must avoid crystals and may not occupy the same path or shelter simultaneously.

For each region, move every robot onto a separate shelter in the fewest possible instructions. A movement instruction sends one robot one tile up, down, left, or right.

Multiply together the minimum instruction counts for all regions.

### Example

```txt
###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...S#...S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#.#
#####.#.#.###.###.#.#.#
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@...#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#....#
#.#######.#.###.#.#####.#
#...#...#.#.#...#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....S#...#..S#
#########################
```

In the first region, the three robots reach separate shelters in `28` instructions. One possible distribution takes `8` instructions for the left robot (`DDDDRRRR`), `8` for the middle robot (`RRRRDDDD`), and `12` for the right robot (`DDDDRRUURRDD`).

The minimum instruction counts are `28`, `36`, and `48`, so the required product is `28 * 36 * 48 = 48384`.
