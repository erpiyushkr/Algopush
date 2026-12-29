class Solution:
    def countPairs(self, nums: list[int], d: int) -> int:
        def digits(x: int) -> int:
            return sum(int(c) for c in str(x))

        n = len(nums)
        return sum(
            digits(nums[i]) == digits(nums[j])
            for i in range(n)
            for j in range(i + d, n)
        )
