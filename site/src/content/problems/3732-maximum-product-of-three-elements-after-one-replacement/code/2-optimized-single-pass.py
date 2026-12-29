class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        max1 = max2 = max3 = float('-inf')
        min1 = min2 = float('inf')

        for num in nums:
            # Update three largest
            if num > max1:
                max3, max2, max1 = max2, max1, num
            elif num > max2:
                max3, max2 = max2, num
            elif num > max3:
                max3 = num

            # Update two smallest
            if num < min1:
                min2, min1 = min1, num
            elif num < min2:
                min2 = num

        max_val = 100000
        min_val = -100000

        # Consider all possible cases
        result = float('-inf')

        # Case 1: Replace min1 with max_val
        result = max(result, max_val * max1 * max2)

        # Case 2: Replace min1 with min_val
        result = max(result, min_val * max1 * max2)

        # Case 3: Replace max1 with max_val
        result = max(result, max_val * min1 * min2)

        # Case 4: Replace max1 with min_val
        result = max(result, min_val * min1 * min2)

        # Keep the smallest and the largest, replace any other element
        result = max(result, min_val * min1 * max1)

        # Case 5: Original combinations without replacement
        result = max(result, max1 * max2 * max3)
        result = max(result, min1 * min2 * max1)

        return result
