# --- Day 8: Word Pass ---

Full puzzle text: <https://adventofcode.com/2026/day/8>

## Part 1 (summary)

Start with the seed string. On step `N`, take `N` letters beginning at the `N`th letter of the current string, reverse them, and append them. Continue until the string contains the requested password, then read the range identified by the password start and length.

### Example

```txt
Seed: abcde
Password start: 60
Password length: 8
```

The password is `dceacbed`.

For this example, the 1-based indexes used at each step are:

| Step | Source indexes | Selected letters | Reversed letters | String after step                                                         |
| ---: | -------------: | :--------------- | :--------------- | :------------------------------------------------------------------------ |
|    1 |            1-1 | `a`              | `a`              | `abcdea`                                                                  |
|    2 |            2-3 | `bc`             | `cb`             | `abcdeacb`                                                                |
|    3 |            3-5 | `cde`            | `edc`            | `abcdeacbedc`                                                             |
|    4 |            4-7 | `deac`           | `caed`           | `abcdeacbedccaed`                                                         |
|    5 |            5-9 | `eacbe`          | `ebcae`          | `abcdeacbedccaedebcae`                                                    |
|    6 |           6-11 | `acbedc`         | `cdebca`         | `abcdeacbedccaedebcaecdebca`                                              |
|    7 |           7-13 | `cbedcca`        | `accdebc`        | `abcdeacbedccaedebcaecdebcaaccdebc`                                       |
|    8 |           8-15 | `bedccaed`       | `deaccdeb`       | `abcdeacbedccaedebcaecdebcaaccdebcdeaccdeb`                               |
|    9 |           9-17 | `edccaedeb`      | `bedeaccde`      | `abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccde`                      |
|   10 |          10-19 | `dccaedebca`     | `acbedeaccd`     | `abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccd`            |
|   11 |          11-21 | `ccaedebcaec`    | `ceacbedeacc`    | `abcdeacbedccaedebcaecdebcaaccdebcdeaccdebbedeaccdeacbedeaccdceacbedeacc` |

## Part 2 (summary)

Add `100_000_000_000_000` to the password start, then run the string extension algorithm until the extended string is long enough and read the requested password range.

### Example

```txt
Seed: abcde
Password start: 60
Password length: 8
```

The adjusted password start is `100000000000060`. The resulting password is `edebcaac`.
