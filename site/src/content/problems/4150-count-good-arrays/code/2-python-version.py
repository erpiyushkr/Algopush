class Solution:
    def countGoodArrays(self, nums: list[int]) -> int:
        def build(i: int, last: int) -> int:
            if i == len(nums):
                return 1
            return sum(build(i + 1, v) for v in range(1, nums[i] + 1)
                       if i == 0 or abs(v - last) <= 1)

        return build(0, 0) % 1_000_000_007
