class Solution:
    def minArraySum(self, nums: list[int]) -> int:
        M = max(nums)
        smallest = [0] * (M + 1)             # smallest divisor in the array
        for d in sorted(set(nums)):
            if smallest[d]:
                continue
            for x in range(d, M + 1, d):
                if not smallest[x]:
                    smallest[x] = d
        return sum(smallest[x] for x in nums)
