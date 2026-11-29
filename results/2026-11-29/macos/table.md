
## 10 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 10.1 | 7.8 | 12 | 10 |  |
| reuben, bare | 8.4 | 7.3 | 10 | 10 | 18,972 |
| reuben, bare, footnote back-links off | 8.8 | 7.0 | 10 | 10 | 18,372 |
| reuben, bare + checks | 7.9 | 7.1 | 10 | 10 | 18,972 |
| hugo, bare, highlighting on | 81.7 | 58.9 | 99 | 49 | 25,826 |
| hugo, bare, highlighting off | 67.2 | 54.1 | 82 | 47 | 19,006 |
| zola, bare, highlighting on | 50.4 | 40.6 | 52 | 60 | 22,410 |
| zola, bare, highlighting off | 16.2 | 14.0 | 15 | 23 | 17,190 |
| eleventy, bare | 296.6 | 252.4 | 359 | 102 | 17,833 |
| astro, bare, highlighting off | 1388.1 | 1064.4 | 1877 | 331 | 19,726 |
| starlight, defaults | 2376.8 | 1912.0 | 2995 | 455 | 1,120,043 |
| jekyll, bare, highlighting off | 391.4 | 327.5 | 373 | 39 | 19,432 |
| mdbook, bare | 14.8 | 11.1 | 12 | 10 | 782,029 |

## 50 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 17.4 | 14.0 | 27 | 10 |  |
| reuben, bare | 18.3 | 11.7 | 30 | 10 | 95,954 |
| reuben, bare, footnote back-links off | 13.3 | 10.8 | 20 | 10 | 92,954 |
| reuben, bare + checks | 19.6 | 13.6 | 29 | 11 | 95,954 |
| hugo, bare, highlighting on | 79.3 | 70.2 | 113 | 56 | 130,032 |
| hugo, bare, highlighting off | 70.6 | 62.4 | 92 | 51 | 95,932 |
| zola, bare, highlighting on | 50.8 | 46.3 | 56 | 61 | 112,872 |
| zola, bare, highlighting off | 21.1 | 19.3 | 24 | 24 | 86,772 |
| eleventy, bare | 268.1 | 237.4 | 345 | 111 | 90,199 |
| astro, bare, highlighting off | 2114.5 | 1442.7 | 2368 | 331 | 99,732 |
| starlight, defaults | 3086.4 | 2696.6 | 4418 | 491 | 2,162,974 |
| jekyll, bare, highlighting off | 617.0 | 476.4 | 555 | 40 | 98,262 |
| mdbook, bare | 23.8 | 19.4 | 21 | 12 | 878,251 |

## 1000 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 264.8 | 187.4 | 417 | 14 |  |
| reuben, bare | 200.9 | 156.2 | 324 | 14 | 1,934,109 |
| reuben, bare, footnote back-links off | 191.1 | 165.1 | 331 | 14 | 1,874,109 |
| reuben, bare + checks | 293.1 | 189.0 | 532 | 17 | 1,934,109 |
| hugo, bare, highlighting on | 642.3 | 519.0 | 1273 | 148 | 2,614,757 |
| hugo, bare, highlighting off | 493.4 | 364.2 | 847 | 123 | 1,932,757 |
| zola, bare, highlighting on | 401.5 | 275.6 | 586 | 82 | 2,271,177 |
| zola, bare, highlighting off | 194.4 | 125.1 | 267 | 45 | 1,749,177 |
| eleventy, bare | 945.0 | 776.4 | 1276 | 188 | 1,818,724 |
| astro, bare, highlighting off | 2957.0 | 1919.2 | 3802 | 547 | 2,009,707 |
| starlight, defaults | 6874.0 | 5804.6 | 9224 | 1143 | 26,935,134 |
| jekyll, bare, highlighting off | 1962.6 | 1682.4 | 1898 | 59 | 1,980,307 |
| mdbook, bare | 841.8 | 766.3 | 834 | 50 | 3,178,762 |

## 10000 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 1875.6 | 1756.6 | 3697 | 53 |  |
| reuben, bare | 1547.2 | 1343.9 | 2768 | 53 | 19,442,709 |
| reuben, bare, footnote back-links off | 1572.5 | 1477.9 | 2479 | 55 | 18,842,709 |
| reuben, bare + checks | 2277.1 | 1880.1 | 3755 | 79 | 19,442,709 |
| hugo, bare, highlighting on | 4473.4 | 3637.0 | 10389 | 869 | 26,248,757 |
| hugo, bare, highlighting off | 2828.8 | 2416.6 | 5802 | 711 | 19,428,757 |
| zola, bare, highlighting on | 2229.2 | 2194.7 | 3687 | 273 | 22,812,777 |
| zola, bare, highlighting off | 1228.8 | 1183.9 | 2117 | 239 | 17,592,777 |
| eleventy, bare | 8172.1 | 8097.5 | 8955 | 521 | 18,288,724 |
| astro, bare, highlighting off | 10724.3 | 10489.7 | 12419 | 2796 | 20,198,707 |
| starlight, defaults | 71454.8 | 40799.2 | 85231 | 3557 | 261,724,708 |
| jekyll, bare, highlighting off | 12315.4 | 11880.5 | 12136 | 189 | 19,904,707 |
| mdbook, bare | 107118.2 | 104579.2 | 106078 | 403 | 25,124,366 |
