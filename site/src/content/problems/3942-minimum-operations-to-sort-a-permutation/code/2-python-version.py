class Solution:
    def minOperations(self, nums: list[int]) -> int:
        goal = tuple(sorted(nums))
        level, seen, steps = {tuple(nums)}, {tuple(nums)}, 0
        while level:
            if goal in level:
                return steps
            level = {b for a in level for b in (a[::-1], a[1:] + a[:1])} - seen
            seen |= level
            steps += 1
        return -1
