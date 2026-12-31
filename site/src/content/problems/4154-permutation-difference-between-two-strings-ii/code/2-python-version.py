from collections import defaultdict

class Solution:
    def findPermutationDifference(self, s: str, t: str) -> int:
        in_s, in_t = defaultdict(list), defaultdict(list)
        for i, (a, b) in enumerate(zip(s, t)):
            in_s[a].append(i)
            in_t[b].append(i)
        return sum(abs(i - j) for c in in_s for i, j in zip(in_s[c], in_t[c]))
