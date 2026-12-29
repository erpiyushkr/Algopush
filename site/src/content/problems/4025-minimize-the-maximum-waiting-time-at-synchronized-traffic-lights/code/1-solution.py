class Solution:
    def minPenalty(self, period: int, lights: list[int], arrivalTime: list[int]) -> int:
        green = max(lights)
        # position in the cycle for every car that meets a red light
        late = [t % period for t in arrivalTime if t % period >= green]
        return period - min(late) if late else 0
