from itertools import accumulate

class Solution:
    def minLights(self, lights: list[int]) -> int:
        n = len(lights)
        change = [0] * (n + 1)
        for i, v in enumerate(lights):
            if v:
                change[max(0, i - v)] += 1
                change[min(n - 1, i + v) + 1] -= 1
        lit = list(accumulate(change))           # bulbs per position

        answer = i = 0
        while i < n:
            if lit[i]:
                i += 1
            else:
                answer += 1                      # bulb at i + 1
                i += 3
        return answer
