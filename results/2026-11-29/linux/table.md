
## 10 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 3.1 | 3.0 | 6 | 14 |  |
| reuben, bare | 3.1 | 2.9 | 6 | 15 | 18,972 |
| reuben, bare, footnote back-links off | 3.0 | 2.9 | 5 | 15 | 18,372 |
| reuben, bare + checks | 3.4 | 3.3 | 7 | 14 | 18,972 |
| hugo, bare, highlighting on | 38.7 | 37.0 | 68 | 53 | 25,826 |
| hugo, bare, highlighting off | 34.8 | 33.0 | 56 | 50 | 19,006 |
| zola, bare, highlighting on | 52.1 | 50.2 | 57 | 57 | 22,410 |
| zola, bare, highlighting off | 14.5 | 14.3 | 17 | 28 | 17,190 |
| eleventy, bare | 229.4 | 222.0 | 297 | 95 | 17,833 |
| astro, bare, highlighting off | 1044.4 | 1023.2 | 1605 | 534 | 19,726 |
| starlight, defaults | 1579.8 | 1568.6 | 2536 | 676 | 1,120,076 |
| jekyll, bare, highlighting off | 244.6 | 241.8 | 244 | 47 | 19,432 |
| mdbook, bare | 5.0 | 4.9 | 5 | 12 | 782,029 |

## 50 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 5.0 | 4.8 | 12 | 14 |  |
| reuben, bare | 4.9 | 4.8 | 12 | 14 | 95,954 |
| reuben, bare, footnote back-links off | 4.9 | 4.8 | 12 | 14 | 92,954 |
| reuben, bare + checks | 6.8 | 6.6 | 18 | 15 | 95,954 |
| hugo, bare, highlighting on | 51.4 | 49.0 | 108 | 59 | 130,032 |
| hugo, bare, highlighting off | 43.1 | 42.3 | 81 | 55 | 95,932 |
| zola, bare, highlighting on | 60.8 | 58.7 | 72 | 57 | 112,872 |
| zola, bare, highlighting off | 16.5 | 16.3 | 21 | 29 | 86,772 |
| eleventy, bare | 255.7 | 252.4 | 347 | 104 | 90,199 |
| astro, bare, highlighting off | 1103.7 | 1090.8 | 1698 | 540 | 99,732 |
| starlight, defaults | 1858.9 | 1836.2 | 3084 | 706 | 2,163,193 |
| jekyll, bare, highlighting off | 302.3 | 297.5 | 302 | 48 | 98,262 |
| mdbook, bare | 9.2 | 9.0 | 9 | 13 | 878,251 |

## 1000 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 48.3 | 47.2 | 170 | 18 |  |
| reuben, bare | 49.4 | 48.1 | 175 | 18 | 1,934,109 |
| reuben, bare, footnote back-links off | 49.9 | 49.3 | 177 | 18 | 1,874,109 |
| reuben, bare + checks | 85.6 | 84.0 | 287 | 21 | 1,934,109 |
| hugo, bare, highlighting on | 319.7 | 312.7 | 1044 | 158 | 2,614,757 |
| hugo, bare, highlighting off | 200.4 | 192.1 | 581 | 130 | 1,932,757 |
| zola, bare, highlighting on | 237.0 | 229.1 | 442 | 75 | 2,271,177 |
| zola, bare, highlighting off | 75.3 | 67.8 | 188 | 47 | 1,749,177 |
| eleventy, bare | 633.0 | 627.5 | 1020 | 181 | 1,818,724 |
| astro, bare, highlighting off | 1904.2 | 1878.2 | 2833 | 728 | 2,009,707 |
| starlight, defaults | 5799.1 | 5702.3 | 9231 | 1133 | 26,936,152 |
| jekyll, bare, highlighting off | 1635.3 | 1615.4 | 1635 | 60 | 1,980,307 |
| mdbook, bare | 697.4 | 690.7 | 697 | 46 | 3,178,762 |

## 10000 pages

| tool | median ms | min ms | user + sys ms | peak RSS MiB | output bytes |
|---|---|---|---|---|---|
| reuben baseline, bare | 486.6 | 484.4 | 1669 | 47 |  |
| reuben, bare | 491.6 | 485.6 | 1685 | 47 | 19,442,709 |
| reuben, bare, footnote back-links off | 489.3 | 488.3 | 1692 | 48 | 18,842,709 |
| reuben, bare + checks | 878.8 | 877.4 | 2833 | 79 | 19,442,709 |
| hugo, bare, highlighting on | 2874.0 | 2869.7 | 10087 | 983 | 26,248,757 |
| hugo, bare, highlighting off | 1713.8 | 1613.2 | 5475 | 822 | 19,428,757 |
| zola, bare, highlighting on | 1851.8 | 1806.9 | 3446 | 244 | 22,812,777 |
| zola, bare, highlighting off | 560.0 | 549.7 | 1296 | 211 | 17,592,777 |
| eleventy, bare | 5614.8 | 5563.6 | 7546 | 529 | 18,288,724 |
| astro, bare, highlighting off | 9349.0 | 9260.1 | 11705 | 1865 | 20,198,707 |
| starlight, defaults | 49464.2 | 49046.5 | 70062 | 3455 | 261,725,856 |
| jekyll, bare, highlighting off | 15700.2 | 15162.5 | 15678 | 164 | 19,904,707 |
| mdbook, bare | 64793.9 | 63993.7 | 64787 | 355 | 25,124,366 |
