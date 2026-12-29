class Solution:
    def findMirrorException(self, nums: list[int]) -> int:
        seen = set(nums)
        for x in nums:
            rev, y = 0, x
            while y > 0:
                rev = rev * 10 + y % 10
                y //= 10
            if rev not in seen:
                return x
        return -1
