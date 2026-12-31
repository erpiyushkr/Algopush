class Solution:
    def maxTotal(self, nums: list[int], s: str) -> int:
        # free: best sum if cell i has no token of its own on it
        # used: best sum if the token of cell i stays there
        free, used = 0, 0
        for i, x in enumerate(nums):
            if s[i] == "0":
                free, used = max(free, used), float("-inf")
            else:
                move = free + nums[i - 1] if i > 0 else 0
                free, used = move, max(free, used) + x
        return max(free, used)
