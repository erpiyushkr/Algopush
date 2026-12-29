class Solution:
    def filterOccupiedIntervals(self, occupiedIntervals: list[list[int]], freeStart: int, freeEnd: int) -> list[list[int]]:
        numbers = set()
        for a, b in occupiedIntervals:
            numbers.update(range(a, b + 1))
        numbers -= set(range(freeStart, freeEnd + 1))

        answer = []
        for x in sorted(numbers):
            if answer and answer[-1][1] == x - 1:
                answer[-1][1] = x
            else:
                answer.append([x, x])
        return answer
