class Solution:
    def countValidSubarrays(self, nums: list[int], x: int) -> int:
        count = 0
        for l in range(len(nums)):
            total = 0
            for r in range(l, len(nums)):
                total += nums[r]
                if total % 10 == x:              # the cheap test first
                    first = total
                    while first >= 10:
                        first //= 10
                    count += first == x
        return count
