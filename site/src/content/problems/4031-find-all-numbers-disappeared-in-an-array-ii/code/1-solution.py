class Solution:
    def findDisappearedNumbers(self, nums: list[int], lower: int, upper: int) -> list[list[int]]:
        answer = []
        start = lower                            # first number not handled yet
        for x in sorted(set(nums)):
            if lower <= x <= upper:
                if start < x:
                    answer.append([start, x - 1])
                start = x + 1
        if start <= upper:
            answer.append([start, upper])
        return answer
