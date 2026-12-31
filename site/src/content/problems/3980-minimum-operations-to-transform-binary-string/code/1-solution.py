class Solution:
    def minOperations(self, s1: str, s2: str) -> int:
        if (s1, s2) == ("1", "0"):
            return -1
        cost = i = 0
        while i < len(s1):
            if s1[i] != s2[i]:
                if s1[i] == "0":
                    cost += 1                         # set one position
                elif s1[i:i + 2] == "11" and s2[i:i + 2] == "00":
                    cost += 1                         # two at once
                    i += 1
                else:
                    cost += 2                         # needs help from a neighbour
            i += 1
        return cost
