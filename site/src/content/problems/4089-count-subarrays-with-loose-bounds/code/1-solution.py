class Solution:
    def countSubarrays(self, nums: list[int], minK: int, maxK: int) -> int:
        answer = run = 0                  # run: allowed elements in a row
        for x in nums:
            run = run + 1 if minK <= x <= maxK else 0
            answer += run
        return answer
