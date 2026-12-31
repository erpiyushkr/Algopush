class Solution:
    def maxTotal(self, nums: list[int], s: str) -> int:
        total = i = 0
        while i < len(nums):
            if s[i] == "0":
                i += 1
                continue
            start = i
            while i < len(nums) and s[i] == "1":
                i += 1
            if start == 0:
                total += sum(nums[:i])                # no free cell on the left
            else:
                cells = nums[start - 1:i]
                total += sum(cells) - min(cells)      # one cell stays empty
        return total
