class Solution:
    def minOperations(self, nums: list[int], sum: int) -> int:
        def best(i: int, left: int) -> float:
            if left == 0:
                return 0
            if i == len(nums) or left < 0:
                return float("inf")
            result = best(i + 1, left)               # leave it out
            v, p = nums[i], 0
            while v > 0:
                result = min(result, p + best(i + 1, left - v))
                v, p = v // 2, p + 1
            v, p = 2 * nums[i], 1
            while v <= left:
                result = min(result, p + best(i + 1, left - v))
                v, p = 2 * v, p + 1
            return result

        answer = best(0, sum)
        return -1 if answer == float("inf") else answer
