class Solution:
    def findMissingElements(self, nums: List[int]) -> List[int]:
        min_num = min(nums)
        max_num = max(nums)
        range_size = max_num - min_num + 1

        present = [False] * range_size
        for num in nums:
            present[num - min_num] = True

        result = []
        for i in range(range_size):
            if not present[i]:
                result.append(i + min_num)

        return result
