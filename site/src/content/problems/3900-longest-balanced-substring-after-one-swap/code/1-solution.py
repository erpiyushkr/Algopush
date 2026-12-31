from collections import defaultdict

class Solution:
    def longestBalanced(self, s: str) -> int:
        ones = s.count("1")
        limit = 2 * min(ones, len(s) - ones)
        first = defaultdict(list)                # two positions per prefix sum
        first[0].append(0)
        best = p = 0
        for i, c in enumerate(s, 1):
            p += 1 if c == "1" else -1
            for q in (p, p - 2, p + 2):
                for start in first[q]:
                    if i - start <= limit:
                        best = max(best, i - start)
                        break
            if len(first[p]) < 2:
                first[p].append(i)
        return best
