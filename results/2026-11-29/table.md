
## 10 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 8.1 | 7.5 | 12 | 15 |  |
| reuben, bare | 7.5 | 7.1 | 11 | 15 | 18,972 |
| reuben, bare, footnote back-links off | 7.4 | 6.7 | 11 | 14 | 18,372 |
| reuben, bare + checks | 8.5 | 7.2 | 13 | 15 | 18,972 |
| hugo, bare, highlighting on | 76.7 | 67.4 | 121 | 52 | 25,826 |
| hugo, bare, highlighting off | 83.8 | 65.9 | 127 | 50 | 19,006 |
| zola, bare, highlighting on | 94.9 | 85.8 | 103 | 57 | 22,410 |
| zola, bare, highlighting off | 20.8 | 19.4 | 24 | 28 | 17,190 |
| eleventy, bare | 361.1 | 319.4 | 525 | 93 | 17,833 |
| astro, bare, highlighting off | 1992.6 | 1722.5 | 2995 | 546 | 19,726 |
| starlight, defaults | 2963.5 | 2720.3 | 4769 | 678 | 1,120,117 |
| jekyll, bare, highlighting off | 519.2 | 461.9 | 516 | 38 | 19,432 |
| mdbook, bare | 13.6 | 10.5 | 13 | 12 | 782,029 |

## 50 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 14.3 | 12.4 | 31 | 15 |  |
| reuben, bare | 14.2 | 12.3 | 32 | 15 | 95,954 |
| reuben, bare, footnote back-links off | 15.1 | 13.2 | 34 | 15 | 92,954 |
| reuben, bare + checks | 17.8 | 15.3 | 39 | 15 | 95,954 |
| hugo, bare, highlighting on | 115.3 | 100.1 | 229 | 60 | 130,032 |
| hugo, bare, highlighting off | 100.4 | 81.3 | 187 | 55 | 95,932 |
| zola, bare, highlighting on | 121.6 | 105.5 | 156 | 57 | 112,872 |
| zola, bare, highlighting off | 30.0 | 26.3 | 41 | 28 | 86,772 |
| eleventy, bare | 496.1 | 390.6 | 745 | 94 | 90,199 |
| astro, bare, highlighting off | 2416.0 | 1970.9 | 3486 | 561 | 99,732 |
| starlight, defaults | 3174.9 | 2945.8 | 5250 | 711 | 2,162,874 |
| jekyll, bare, highlighting off | 616.1 | 511.1 | 608 | 39 | 98,262 |
| mdbook, bare | 22.0 | 17.7 | 22 | 13 | 878,251 |

## 1000 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 119.6 | 57.1 | 436 | 18 |  |
| reuben, bare | 190.3 | 113.5 | 702 | 18 | 1,934,109 |
| reuben, bare, footnote back-links off | 286.5 | 260.8 | 1053 | 18 | 1,874,109 |
| reuben, bare + checks | 381.9 | 330.8 | 1389 | 21 | 1,934,109 |
| hugo, bare, highlighting on | 985.9 | 927.4 | 2874 | 146 | 2,614,757 |
| hugo, bare, highlighting off | 887.9 | 842.8 | 2335 | 120 | 1,932,757 |
| zola, bare, highlighting on | 803.1 | 683.0 | 1901 | 74 | 2,271,177 |
| zola, bare, highlighting off | 377.1 | 275.0 | 1278 | 46 | 1,749,177 |
| eleventy, bare | 2095.2 | 1773.0 | 2726 | 142 | 1,818,724 |
| astro, bare, highlighting off | 5473.4 | 5146.7 | 7044 | 678 | 2,009,707 |
| starlight, defaults | 13017.6 | 11040.1 | 18909 | 1117 | 26,935,842 |
| jekyll, bare, highlighting off | 3252.9 | 3157.3 | 3232 | 53 | 1,980,307 |
| mdbook, bare | 1537.5 | 1280.8 | 1511 | 45 | 3,178,762 |

## 10000 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 3399.5 | 2160.6 | 12546 | 46 |  |
| reuben, bare | 3849.8 | 3601.7 | 14477 | 46 | 19,442,709 |
| reuben, bare, footnote back-links off | 3553.8 | 3252.3 | 13725 | 47 | 18,842,709 |
| reuben, bare + checks | 4395.7 | 3632.6 | 16129 | 78 | 19,442,709 |
| hugo, bare, highlighting on | 8531.5 | 8217.9 | 25096 | 927 | 26,248,757 |
| hugo, bare, highlighting off | 7399.7 | 7372.2 | 19430 | 729 | 19,428,757 |
| zola, bare, highlighting on | 5624.3 | 5154.2 | 12494 | 241 | 22,812,777 |
| zola, bare, highlighting off | 3816.2 | 3634.4 | 12951 | 209 | 17,592,777 |
| eleventy, bare | 14720.6 | 14102.9 | 17598 | 444 | 18,288,724 |
| astro, bare, highlighting off | 28997.0 | 22662.1 | 30887 | 1713 | 20,198,707 |
| starlight, defaults | 106308.8 | 100270.7 | 134032 | 3384 | 261,726,585 |
| jekyll, bare, highlighting off | 30263.6 | 29013.3 | 30136 | 161 | 19,904,707 |
| mdbook, bare | 113884.5 | 109339.6 | 113213 | 354 | 25,124,366 |
