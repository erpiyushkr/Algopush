import random

class Solution:

    def partition(self, nums: list[int], left: int, right: int, pivot_index: int) -> int:
        pivot_value = nums[pivot_index]
        # Move pivot to end
        nums[pivot_index], nums[right] = nums[right], nums[pivot_index]

        store_index = left

        for i in range(left, right):
            if nums[i] < pivot_value:
                nums[store_index], nums[i] = nums[i], nums[store_index]
                store_index += 1

        # Move pivot to its final place
        nums[right], nums[store_index] = nums[store_index], nums[right]

        return store_index

    def quickselect(self, nums: list[int], left: int, right: int, k: int) -> int:
        if left == right:
            return nums[left]

        # Random pivot for better average performance
        pivot_index = random.randint(left, right)
        pivot_index = self.partition(nums, left, right, pivot_index)

        if k == pivot_index:
            return nums[k]
        elif k < pivot_index:
            return self.quickselect(nums, left, pivot_index - 1, k)
        else:
            return self.quickselect(nums, pivot_index + 1, right, k)

    def absDifference(self, nums: list[int], k: int) -> int:
        n = len(nums)

        # Make copies for finding smallest and largest
        nums_for_smallest = nums.copy()
        nums_for_largest = nums.copy()

        # Find kth smallest element
        kth_smallest = self.quickselect(nums_for_smallest, 0, n - 1, k - 1)

        # Find kth largest element (which is (n-k)th smallest)
        kth_largest = self.quickselect(nums_for_largest, 0, n - 1, n - k)

        # Sum k smallest elements
        sum_smallest = 0
        for num in nums:
            if num < kth_smallest:
                sum_smallest += num

        # Count how many elements equal to kth_smallest we need to include
        count_kth_smallest = nums.count(kth_smallest)

        # Add remaining elements equal to kth_smallest to reach k total
        needed = k
        for num in nums:
            if num < kth_smallest:
                needed -= 1
        sum_smallest += needed * kth_smallest

        # Sum k largest elements
        sum_largest = 0
        for num in nums:
            if num > kth_largest:
                sum_largest += num

        # Count how many elements equal to kth_largest we need to include
        count_kth_largest = nums.count(kth_largest)

        # Add remaining elements equal to kth_largest to reach k total
        needed = k
        for num in nums:
            if num > kth_largest:
                needed -= 1
        sum_largest += needed * kth_largest

        return abs(sum_largest - sum_smallest)
