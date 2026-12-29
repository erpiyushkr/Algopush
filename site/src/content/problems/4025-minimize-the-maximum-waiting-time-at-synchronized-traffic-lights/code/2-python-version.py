from itertools import count

class Solution:
    def minPenalty(self, period: int, lights: list[int], arrivalTime: list[int]) -> int:
        def wait(t: int, green: int) -> int:
            return next(d for d in count() if (t + d) % period < green)

        return max(min(wait(t, g) for g in lights) for t in arrivalTime)
