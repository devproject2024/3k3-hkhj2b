## Research question

How much can a daily average hide about delays in the data that feeds an operational dashboard?

## Method

We constructed 1,200 simulated records over a five-day window. Each record has an event timestamp and an arrival timestamp. We assigned routine delays of one to five minutes and introduced a single delayed batch. We then compared overall latency with the worst hour of the simulation.

## Illustrative findings

- The median simulated record arrived in **3 minutes**.
- The slowest hour had a simulated **95th-percentile delay of 42 minutes**.
- A dashboard that only displayed the daily median would have missed the delayed batch.

## What we would validate next

Compare event and arrival timestamps on actual feeds, segment by integration and check for repeated delays around scheduled jobs. Set any freshness threshold with the team using the data.

## Limitations

This is a fictional example using synthetic data. These numbers describe the example scenario and do not represent real clients, systems, or investment performance.
