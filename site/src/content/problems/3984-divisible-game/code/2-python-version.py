class Solution:
    def divisibleGame(self, nums: list[int]) -> int:
        best, choice = float("-inf"), 2
        for k in range(2, max(nums) + 2):
            for left in range(len(nums)):
                score = 0
                for x in nums[left:]:
                    score += x if x % k == 0 else -x
                    if score > best:
                        best, choice = score, k
        return best * choice % (10 ** 9 + 7)
