from collections import Counter

class Solution:
    def rearrangeArray(self, nums: list[int]) -> list[int]:
        left = Counter(nums)
        ans = []
        while left:
            ans += sorted(left)
            left -= Counter(left.keys())    # one copy of each value leaves
        return ans
