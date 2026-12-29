class Solution:
    def maximumWidth(self, planks: list[int]) -> int:
        a = sorted(planks)
        targets = set(a) | {x + y for i, x in enumerate(a) for y in a[i + 1:]}
        best = 0
        for h in targets:
            width, i, j = a.count(h), 0, len(a) - 1
            while i < j:
                total = a[i] + a[j]
                if total == h:
                    width, i, j = width + 1, i + 1, j - 1
                elif total < h:
                    i += 1
                else:
                    j -= 1
            best = max(best, width)
        return best
