class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        num_map = {}
        n = len(nums)

        # Build the hash table
        for i in range(n):
            num_map[nums[i]] = i

        # Find the complement
        for i in range(n):
            complement = target - nums[i]
            if complement in num_map and num_map[complement] != i:
                return [i, num_map[complement]]
        return []
