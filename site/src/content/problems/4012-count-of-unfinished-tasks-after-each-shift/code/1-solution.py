from bisect import bisect_right
from itertools import accumulate

class Solution:
    def countTasks(self, tasks: list[int], shifts: list[int]) -> list[int]:
        prefix = list(accumulate(tasks))
        answer, worked = [], 0
        for shift in shifts:
            worked += shift
            if worked >= prefix[-1]:
                worked = 0                        # the next round starts fresh
                answer.append(0)
            else:
                answer.append(len(tasks) - bisect_right(prefix, worked))
        return answer
