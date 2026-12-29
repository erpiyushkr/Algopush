class Solution:
    def aggregateTimeSeries(self, series1: list[list[int]], series2: list[list[int]]) -> list[list[int]]:
        end = [float("inf"), 0]                  # marks a finished series
        a, b = series1 + [end], series2 + [end]
        i = j = 0
        answer = []
        while i < len(series1) or j < len(series2):
            t = min(a[i][0], b[j][0])
            # the current entry is the next available value
            answer.append([t, a[i][1] + b[j][1]])
            i += a[i][0] == t
            j += b[j][0] == t
        return answer
