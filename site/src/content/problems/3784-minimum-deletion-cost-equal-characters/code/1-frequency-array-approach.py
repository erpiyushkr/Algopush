class Solution:
    def minCost(self, s: str, cost: list[int]) -> int:
        total = 0
        freq = [0] * 26

        for i in range(len(s)):
            total += cost[i]
            freq[ord(s[i]) - ord('a')] += cost[i]

        max_freq = max(freq)
        return total - max_freq
