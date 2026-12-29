class Solution:
    def maxSum(self, nums: List[int]) -> int:
        distinct_positives = set()
        max_element = float('-inf')

        # Process each number in the array
        for num in nums:
            # Update max element for negative case handling
            if num > max_element:
                max_element = num

            # Add positive numbers to set
            if num > 0:
                distinct_positives.add(num)

        # Calculate sum of distinct positives
        total = sum(distinct_positives)

        # Return sum if positive, else max element
        return total if total > 0 else max_element
