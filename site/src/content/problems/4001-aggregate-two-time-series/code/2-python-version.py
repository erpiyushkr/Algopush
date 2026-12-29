class Solution:
    def aggregateTimeSeries(self, series1: list[list[int]], series2: list[list[int]]) -> list[list[int]]:
        def value(series: list[list[int]], t: int) -> int:
            return next((v for time, v in series if time >= t), 0)

        times = sorted({t for t, _ in series1 + series2})
        return [[t, value(series1, t) + value(series2, t)] for t in times]
