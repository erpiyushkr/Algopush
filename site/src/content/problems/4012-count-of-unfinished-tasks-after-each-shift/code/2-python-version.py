class Solution:
    def countTasks(self, tasks: list[int], shifts: list[int]) -> list[int]:
        answer, left = [], tasks[:]
        for time in shifts:
            while left and time >= left[0]:
                time -= left.pop(0)
            answer.append(len(left))
            if left:
                left[0] -= time               # task in progress
            else:
                left = tasks[:]               # new round
        return answer
