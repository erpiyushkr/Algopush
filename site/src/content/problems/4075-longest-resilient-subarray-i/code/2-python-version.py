class Solution:
    def resilientSubarray(self, nums: list[int], k: int) -> int:
        n, best = len(nums), 0
        for left in range(n):
            total = 0
            for right in range(left, n):
                total += nums[right]
                part = nums[left:right + 1]
                if all((total - x) % k == 0 for x in part):
                    best = max(best, len(part))
        return best
