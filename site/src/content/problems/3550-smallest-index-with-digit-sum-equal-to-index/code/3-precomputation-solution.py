class Solution:
    def smallestIndex(self, nums: List[int]) -> int:
        # Precompute digit sums
        digit_sums = [0] * 1001
        for i in range(1001):
            digit_sums[i] = sum(int(d) for d in str(i))

        for i, num in enumerate(nums):
            if num <= 1000 and digit_sums[num] == i:
                return i
        return -1
