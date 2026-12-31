class Solution:
    def minSetBits(self, nums: list[int], k: int) -> int:
        results = set()
        for i in range(len(nums) - k + 1):
            x = nums[i]
            for value in nums[i:i + k]:
                x &= value
            results.add(x)
        valid = [y for y in range(1, 1 << max(nums).bit_length())
                 if all(y & x for x in results)]
        return min((bin(y).count("1") for y in valid), default=-1)
