class Solution:
    def countCompleteSubarrays(self, nums: List[int]) -> int:
        count = 0
        total_distinct = len(set(nums))

        for i in range(len(nums)):
            current = set()
            for j in range(i, len(nums)):
                current.add(nums[j])
                if len(current) == total_distinct:
                    count += 1

        return count
