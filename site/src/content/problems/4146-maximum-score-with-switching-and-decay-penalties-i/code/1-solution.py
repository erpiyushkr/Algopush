class Solution:
    def maxScore(self, events: list[list[int]], transitionCost: list[list[int]], decay: list[int]) -> int:
        run = [[points] for points in events[0]]      # run[state][length - 1]
        best = list(events[0])
        for step in events[1:]:
            new_run = []
            for s in range(3):
                enter = max(best[p] - transitionCost[p][s] for p in range(3) if p != s)
                stay = [score - decay[s] * r + step[s] for r, score in enumerate(run[s], 1)]
                new_run.append([enter + step[s]] + stay)
            run = new_run
            best = [max(scores) for scores in run]
        return max(best)
