class Solution:
    def maxScore(self, events: list[list[int]], transitionCost: list[list[int]], decay: list[int]) -> int:
        def play(i: int, state: int, length: int) -> int:
            if i == len(events):
                return 0
            options = []
            for s in range(3):
                penalty = decay[s] * length if s == state else transitionCost[state][s]
                options.append(events[i][s] - penalty + play(i + 1, s, length + 1 if s == state else 1))
            return max(options)

        return max(events[0][s] + play(1, s, 1) for s in range(3))
