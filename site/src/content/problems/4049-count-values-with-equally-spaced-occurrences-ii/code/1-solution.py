class Solution:
    def countSpecialIntegers(self, nums: list[int]) -> int:
        last, gaps, count = {}, {}, {}
        for i, x in enumerate(nums):
            if x in last:
                gaps.setdefault(x, set()).add(i - last[x])
            last[x] = i
            count[x] = count.get(x, 0) + 1
        return sum(count[x] >= 3 and len(g) == 1 for x, g in gaps.items())
