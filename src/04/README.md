# --- Day 4: Perilous Pier ---

Full puzzle text: <https://adventofcode.com/2026/day/4>

## Part 1 (summary)

Each line of the puzzle input is a damaged barcode: a sequence of colors
(`r`, `o`, `y`, `g`, `b`, `v`) where `?` marks a position that can't be read.

A barcode is reprinted by giving the printer a list of colors, which it repeats
(cutting off the last repetition) until the barcode's length is reached. The
cost is the number of colors in that list, so for each barcode we want the
shortest list whose repetition matches every known color. Unreadable positions
can be any color.

The answer is the sum of those shortest lengths over all barcodes.

### Example

```txt
rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???
```

Shortest lengths, in order: 3, 2, 5, 4, 1, 1. Total: `16`.

## Part 2 (summary)

The input turns out to be a single barcode that was split across lines by
mistake. Remove every newline to join the lines into one long barcode, then
find the shortest list of printer instructions for that barcode, using the same
rules as part 1.

The answer is that single shortest length.

### Example

```txt
rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r
```

Joined into one barcode:

```txt
rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r
```

Shortest length: `16` (for instance `rrovbrgogryybvro`).
