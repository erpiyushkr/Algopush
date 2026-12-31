class Solution:
    def findPermutationDifference(self, s: str, t: str) -> int:
        diff = dict.fromkeys(s, 0)
        waiting = total = 0
        for a, b in zip(s, t):
            waiting += 1 if diff[a] >= 0 else -1
            diff[a] += 1
            waiting += 1 if diff[b] <= 0 else -1
            diff[b] -= 1
            total += waiting            # one step for every open pair
        return total
