class Solution:
    def absDifference(self, nums: list[int], k: int) -> int:
        n = len(nums)

        # Sort the array in non-decreasing order
        nums.sort()

        # Calculate sum of k smallest elements (first k)
        sum_smallest = sum(nums[:k])

        # Calculate sum of k largest elements (last k)
        sum_largest = sum(nums[-k:])

        # Return absolute difference
        return abs(sum_largest - sum_smallest)
