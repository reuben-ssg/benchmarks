
## 10 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 16.3 | 15.2 | 16 |  |  |
| reuben, bare | 16.4 | 15.2 | 16 |  | 18,972 |
| reuben, bare, footnote back-links off | 16.5 | 15.3 | 16 |  | 18,372 |
| reuben, bare + checks | 17.0 | 15.5 | 16 |  | 18,972 |
| hugo, bare, highlighting on | 79.8 | 73.1 | 109 |  | 25,826 |
| hugo, bare, highlighting off | 76.0 | 67.9 | 109 |  | 19,006 |
| zola, bare, highlighting on | 75.4 | 70.7 | 78 |  | 22,413 |
| zola, bare, highlighting off | 21.2 | 18.9 | 31 |  | 17,193 |
| eleventy, bare | 342.9 | 321.8 | 422 |  | 17,833 |
| astro, bare, highlighting off | 1293.4 | 1273.6 | 1984 |  | 19,726 |
| starlight, defaults | 2008.6 | 1953.0 | 2938 |  | 1,121,828 |
| jekyll, bare, highlighting off | 795.3 | 768.2 | 797 |  | 19,432 |
| mdbook, bare | 23.4 | 22.4 | 16 |  | 782,029 |

## 50 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 21.3 | 20.0 | 31 |  |  |
| reuben, bare | 21.6 | 20.5 | 47 |  | 95,954 |
| reuben, bare, footnote back-links off | 22.3 | 21.2 | 63 |  | 92,954 |
| reuben, bare + checks | 26.2 | 25.3 | 63 |  | 95,954 |
| hugo, bare, highlighting on | 91.3 | 88.5 | 172 |  | 130,032 |
| hugo, bare, highlighting off | 82.6 | 79.5 | 125 |  | 95,932 |
| zola, bare, highlighting on | 91.4 | 82.0 | 125 |  | 112,875 |
| zola, bare, highlighting off | 28.0 | 27.1 | 31 |  | 86,775 |
| eleventy, bare | 352.7 | 344.7 | 438 |  | 90,199 |
| astro, bare, highlighting off | 1487.2 | 1415.3 | 2219 |  | 99,732 |
| starlight, defaults | 2580.4 | 2498.0 | 3969 |  | 2,163,920 |
| jekyll, bare, highlighting off | 957.3 | 941.1 | 953 |  | 98,262 |
| mdbook, bare | 39.6 | 38.2 | 47 |  | 878,251 |

## 1000 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 175.0 | 168.3 | 516 |  |  |
| reuben, bare | 172.6 | 165.8 | 531 |  | 1,934,109 |
| reuben, bare, footnote back-links off | 172.7 | 169.6 | 500 |  | 1,874,109 |
| reuben, bare + checks | 251.0 | 242.9 | 672 |  | 1,934,109 |
| hugo, bare, highlighting on | 523.0 | 499.3 | 1500 |  | 2,614,757 |
| hugo, bare, highlighting off | 395.1 | 386.9 | 1000 |  | 1,932,757 |
| zola, bare, highlighting on | 420.5 | 397.4 | 719 |  | 2,271,180 |
| zola, bare, highlighting off | 216.2 | 208.0 | 438 |  | 1,749,180 |
| eleventy, bare | 994.5 | 977.8 | 1391 |  | 1,818,724 |
| astro, bare, highlighting off | 2424.7 | 2320.5 | 3422 |  | 2,009,707 |
| starlight, defaults | 6964.1 | 6427.9 | 10813 |  | 26,920,172 |
| jekyll, bare, highlighting off | 2692.4 | 2621.4 | 2703 |  | 1,980,307 |
| mdbook, bare | 1157.0 | 1129.5 | 1125 |  | 3,178,762 |

## 10000 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 1721.5 | 1677.8 | 4813 |  |  |
| reuben, bare | 1718.1 | 1654.1 | 4578 |  | 19,442,709 |
| reuben, bare, footnote back-links off | 1711.4 | 1649.3 | 4625 |  | 18,842,709 |
| reuben, bare + checks | 2542.0 | 2519.2 | 6344 |  | 19,442,709 |
| hugo, bare, highlighting on | 4715.3 | 4649.3 | 14109 |  | 26,248,757 |
| hugo, bare, highlighting off | 3571.9 | 3438.8 | 9109 |  | 19,428,757 |
| zola, bare, highlighting on | 3393.0 | 3244.8 | 6250 |  | 22,812,780 |
| zola, bare, highlighting off | 2062.0 | 1997.3 | 3984 |  | 17,592,780 |
| eleventy, bare | 7694.9 | 7656.7 | 9313 |  | 18,288,724 |
| astro, bare, highlighting off | 9342.2 | 9204.0 | 11375 |  | 20,198,707 |
| starlight, defaults | 44354.2 | 43332.9 | 67453 |  | 261,578,142 |
| jekyll, bare, highlighting off | 19636.2 | 18855.1 | 19203 |  | 19,904,707 |
| mdbook, bare | 160976.6 | 125473.8 | 160250 |  | 25,124,366 |
