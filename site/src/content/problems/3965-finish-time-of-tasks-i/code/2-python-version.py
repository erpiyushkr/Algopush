class Solution:
    def finishTime(self, n: int, edges: list[list[int]], baseTime: list[int]) -> int:
        def finish(task: int) -> int:
            times = [finish(v) for u, v in edges if u == task]
            if not times:
                return baseTime[task]
            earliest, latest = min(times), max(times)
            own_duration = (latest - earliest) + baseTime[task]
            return latest + own_duration

        return finish(0)
