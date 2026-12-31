class Solution:
    def longestGoodSubsequence(self, nums: list[int]) -> int:
        def prime(d: int) -> bool:
            return d > 1 and all(d % f for f in range(2, int(d ** 0.5) + 1))

        best = []
        for i in range(len(nums)):
            earlier = [best[j] for j in range(i) if prime(i - j)]
            best.append(1 + max(earlier, default=0))
        return max(best)
