class Solution:
    def isAdjacentDiffAtMostTwo(self, s: str) -> bool:
        differences = [abs(ord(s[i]) - ord(s[i - 1])) for i in range(1, len(s))]
        return max(differences) <= 2
