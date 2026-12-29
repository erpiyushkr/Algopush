class Solution:
    def findDisappearedNumbers(self, nums: list[int], lower: int, upper: int) -> list[list[int]]:
        present, answer = set(nums), []
        for x in range(lower, upper + 1):
            if x in present:
                continue
            if answer and answer[-1][1] == x - 1:
                answer[-1][1] = x
            else:
                answer.append([x, x])
        return answer
