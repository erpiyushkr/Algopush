class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        n = len(nums)
        nums.sort()

        max_val = 100000
        min_val = -100000

        # Case 1: Replace smallest element with max value
        case1 = max_val * nums[n-1] * nums[n-2]

        # Case 2: Replace largest element with max value
        case2 = max_val * nums[0] * nums[1]

        # Case 3: Replace middle element with max value
        case3 = max_val * nums[0] * nums[n-1]

        # Case 4: Replace smallest element with min value
        case4 = min_val * nums[n-1] * nums[n-2]

        # Case 5: Replace largest element with min value
        case5 = min_val * nums[0] * nums[1]

        # Case 8: Replace a middle element with min value (smallest and largest have opposite signs)
        case8 = min_val * nums[0] * nums[n-1]

        # Case 6: Original maximum triple product without replacement
        case6 = nums[n-1] * nums[n-2] * nums[n-3]
        case7 = nums[0] * nums[1] * nums[n-1]

        # Return maximum of all cases
        return max(case1, case2, case3, case4, case5, case6, case7, case8)
