class Solution:
    def longestGoodSubsequence(self, nums: list[int]) -> int:
        def is_prime(x: int) -> bool:
            return x > 1 and all(x % d for d in range(2, int(x**0.5) + 1))

        def extend(i: int) -> int:
            return 1 + max(
                (extend(j) for j in range(i + 1, len(nums))
                 if is_prime(abs(nums[i] - nums[j]))),
                default=0,
            )

        return max(extend(i) for i in range(len(nums)))
