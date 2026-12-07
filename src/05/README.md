# --- Day 5: Rhythmic Factory ---

Full puzzle text: <https://adventofcode.com/2026/day/5>

## Part 1 (summary)

The puzzle input lists the buttons of a fancy microwave, with the initial
screen value set to `0`.

- `[A]` appends `A` to the displayed value, or replaces `0` with `A`.
- `[*A]` multiplies the displayed value by `A`.
- `[/A]` divides the displayed value by `A`, rounding down.
- `[A->B]` replaces every `A` digit in the displayed value with `B`.
- `[oct]` replaces the displayed value with the digits of its octal representation.
- `[bksp]` removes the rightmost digit, using `0` for a one-digit value.

Starting from `0`, find every distinct number reachable using at most three
button presses. The answer is the sum of those values.

### Example

```txt
[9] [*9] [/2] [1->9] [oct] [bksp]
```

The distinct reachable values are:

```txt
0, 1, 2, 4, 5, 8, 9, 11, 13, 36, 40, 49, 81, 89, 99, 119, 121, 143, 729, 819, 891, 999
```

```txt
0: (no buttons pushed)
1: [9][oct][bksp]
2: [9][/2][/2]
4: [9][/2]
5: [9][oct][/2]
8: [9][*9][bksp]
9: [9]
11: [9][oct]
13: [9][oct][oct]
36: [9][/2][*9]
40: [9][*9][/2]
49: [9][9][/2]
81: [9][*9]
89: [9][*9][1->9]
99: [9][9]
119: [9][oct][9]
121: [9][*9][oct]
143: [9][9][oct]
729: [9][*9][*9]
819: [9][*9][9]
891: [9][9][*9]
999: [9][9][9]
```

Their sum is `4268`.

## Part 2 (summary)

With no press limit, find every distinct number reachable from `0` while
respecting a four-digit screen limit. The screen can display values from `0`
through `9999`. A button that would produce a value above `9999` does nothing;
repeatedly pressing a button has no additional effect once it is blocked.

The sum of every distinct reachable value is the answer.

### Example

Using the same buttons:

```txt
[9] [*9] [/2] [1->9] [oct] [bksp]
```

The sum of all distinct reachable values is `35332647`.
