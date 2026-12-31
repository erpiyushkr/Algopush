class Solution:
    def minOperations(self, nums: list[int]) -> int:
        n = len(nums)
        if n < 3:
            return -1
        INF = 10 ** 9
        V = max(nums) + n

        def extend(below: list[int], x: int) -> list[int]:
            """below[v]: cheapest part that ends below v. Adds x and returns the same for the longer part."""
            result = [INF] * (V + 2)
            cheapest = INF
            for v in range(1, V + 1):
                cheapest = min(cheapest, below[v] + abs(x - v))
                result[v + 1] = cheapest
            return result

        left = [[0] * (V + 2)]
        for x in nums:
            left.append(extend(left[-1], x))
        best = INF
        right = extend([0] * (V + 2), nums[-1])
        for i in range(n - 2, 0, -1):
            x = nums[i]
            best = min(best, min(a + b + abs(x - v) for v, (a, b) in enumerate(zip(left[i], right)) if v))
            right = extend(right, x)
        return best
