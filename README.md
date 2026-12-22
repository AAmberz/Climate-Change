# Climate observations by country and month

[Open the monthly report](monthly.csv) · [Source CSVs](Data_csv/) · [SQL analyses](Codes/)

The seven CSV files came from a YouTube tutorial that used AI-generated weather data. This project uses those examples to practice cleaning data and comparing monthly temperatures, air quality and weather events across seven countries. The dates run from January 2024 to December 2025. The figures don’t describe actual weather conditions.

## What counts as a weather event?

In January 2024, the India sample had 93 observations. Mean temperature was 18.55 °C, mean AQI was 259.91 and 19 observations carried an event label. Each city-date row has equal weight. An event spanning several days or locations can appear several times.

## Rebuild from the raw files

From the repository root with Node.js 18 or newer, run

```sh
node report.js
node test.js
```

No database, package installation or network connection is needed. The script reads the seven named files in `Data_csv/` and writes `reports/monthly.csv` and `reports/audit.csv`. The tracked [monthly.csv](monthly.csv) is the reference snapshot. Tests compare the rebuilt values to it. Inspect any difference before updating the snapshot or the baseline checks.

## How the numbers are calculated

1. Read the source dates as month/day/year. Check field counts and calendar dates.
2. Keep the first instance of an identical record. Stop if the same ID has conflicting data.
3. Map `Inda` to India only in the India file and check labels against the file's country.
4. Group by country and month. Average temperature and AQI over the retained rows and count event labels other than `None`. Blank or invalid metrics stop the run.

### Audit of the supplied snapshot

| Check | Result |
| --- | --- |
| Input rows | 15,354 |
| Exact duplicate copies removed | aus_6, bra_17, cnd_28 |
| India labels corrected | 2,193 |
| Missing city | cnd_227 |
| Missing population exposure | aus_1338 |
| Rows used | 15,351 |
| Country-month groups | 168 |

The missing city and missing exposure remain blank. Neither field enters these aggregates. The audit also flags surrounding city whitespace. Every entry identifies a file, source line, ID and action. A row can have multiple flags.

The CSV reader expects the supplied header order and one physical line per record. Quoted commas and escaped quotes are supported. The report reads the raw exports directly. The existing SQL, backup, PDF and Golden Record remain separate and unchanged.
