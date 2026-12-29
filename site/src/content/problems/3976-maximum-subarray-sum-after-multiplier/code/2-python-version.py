class Solution:
    def maxSubarraySum(self, nums: list[int], k: int) -> int:
        def best(a: list[int]) -> int:
            n = len(a)
            return max(sum(a[l:r]) for l in range(n) for r in range(l + 1, n + 1))

        n, answer = len(nums), None
        for l in range(n):
            for r in range(l + 1, n + 1):
                for change in (lambda x: x * k, lambda x: int(x / k)):
                    total = best(nums[:l] + [change(x) for x in nums[l:r]] + nums[r:])
                    answer = total if answer is None else max(answer, total)
        return answer
