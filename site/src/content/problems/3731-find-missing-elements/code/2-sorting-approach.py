class Solution:
    def findMissingElements(self, nums: List[int]) -> List[int]:
        nums.sort()
        min_num = nums[0]
        max_num = nums[-1]

        result = []
        expected = min_num

        for num in nums:
            while expected < num:
                result.append(expected)
                expected += 1
            expected = num + 1

        return result
