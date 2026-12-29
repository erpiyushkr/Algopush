class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        n = len(nums)
        nums.sort()

        MAX = 100000
        MIN = -100000

        candidates = []

        # Strategy 1: Replace with MAX value
        # Replace smallest element
        candidates.append(MAX * nums[n-1] * nums[n-2])
        # Replace second smallest element
        candidates.append(MAX * nums[0] * nums[n-1])
        # Replace largest element
        candidates.append(MAX * nums[0] * nums[1])

        # Strategy 2: Replace with MIN value
        # Replace smallest element
        candidates.append(MIN * nums[n-1] * nums[n-2])
        # Replace largest element
        candidates.append(MIN * nums[0] * nums[1])
        # Replace a middle element, keep the smallest and the largest
        candidates.append(MIN * nums[0] * nums[n-1])

        # Strategy 3: No replacement (original maximum products)
        candidates.append(nums[n-1] * nums[n-2] * nums[n-3])
        candidates.append(nums[0] * nums[1] * nums[n-1])

        return max(candidates)
