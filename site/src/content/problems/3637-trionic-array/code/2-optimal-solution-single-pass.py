class Solution:
    def isTrionic(self, nums: List[int]) -> bool:
        n = len(nums)
        i = 0

        # Strictly increasing to peak p
        while i+1 < n and nums[i] < nums[i+1]:
            i += 1

        # Check valid p (must have increased at least once)
        if i == 0 or i >= n-2:
            return False
        p = i

        # Strictly decreasing to valley q
        while i+1 < n and nums[i] > nums[i+1]:
            i += 1

        # Check valid q (must have decreased at least once)
        if i == p or i >= n-1:
            return False
        q = i

        # Strictly increasing to the end
        while i+1 < n and nums[i] < nums[i+1]:
            i += 1

        # Must reach the last element
        return i == n-1
