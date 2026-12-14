# --- Day 11: Sprawling Warehouse ---

Full puzzle text: <https://adventofcode.com/2026/day/11>

## Part 1 (summary)

The warehouse logistics software has one accumulator and two instructions: `acc = acc + X` and `acc = X - acc`. Instructions can also have a conditional expression, which runs the instruction only when `acc < Y` or `acc > Y`.

Initialize the accumulator to item number `2026`, execute the software from top to bottom, and report the location ID left in the accumulator.

### Example

```txt
acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359
```

Running this program with the accumulator initialized to `2026` produces location ID `3545`.

The execution is:

```txt
2026
-488
25
3912
861
3904
3545
```
