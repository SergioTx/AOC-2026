# --- Day 1: Dusty Shed ---

Full puzzle text: <https://adventofcode.com/2026/day/1>

## Part 1 (summary)

The puzzle input is a list of container ID numbers, one per line. IDs repeat:
each ID identifies a type of item, and the list has one entry per container.

Find the three IDs that occur most often and multiply them together.

### Example

```txt
57 57 55 57 76 78 57 45 43 78 43 76 43 78 57 45 57 76 43 43 76
```

(One ID per line in the real input.) The three most common IDs are 76, 57 and
43, so the answer is `186276`.

## Part 2 (summary)

Same list, but now find the three IDs that occur least often and multiply them
together.

### Example

In the list above the three least common IDs are 45, 78 and 55, so the answer
is `193050`.
