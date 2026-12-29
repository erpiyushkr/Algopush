class Solution:
    def findMirrorException(self, nums: list[int]) -> int:
        for x in nums:
            if int(str(x)[::-1]) not in nums:
                return x
        return -1
