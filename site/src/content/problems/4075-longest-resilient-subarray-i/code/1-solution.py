class Solution:
    def resilientSubarray(self, nums: list[int], k: int) -> int:
        rest = [x % k for x in nums]
        n, best = len(nums), 1
        for left, r in enumerate(rest):
            end = left
            while end < n and rest[end] == r:
                if (end - left) * r % k == 0:        # end - left elements remain
                    best = max(best, end - left + 1)
                end += 1
        return best
