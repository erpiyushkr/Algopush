class Solution:
    def countPairs(self, nums: list[int], d: int) -> int:
        digit_sum = [sum(map(int, str(x))) for x in nums]

        answer = 0
        count = [0] * 82                     # digit sums go up to 81
        for j in range(d, len(nums)):
            count[digit_sum[j - d]] += 1     # index j - d is now far enough
            answer += count[digit_sum[j]]
        return answer
