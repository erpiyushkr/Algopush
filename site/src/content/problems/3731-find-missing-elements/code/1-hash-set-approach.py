class Solution:
    def findMissingElements(self, nums: List[int]) -> List[int]:
        num_set = set(nums)
        min_num = min(nums)
        max_num = max(nums)

        result = []
        for i in range(min_num, max_num + 1):
            if i not in num_set:
                result.append(i)

        return result
