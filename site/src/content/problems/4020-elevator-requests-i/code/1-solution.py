class Solution:
    def elevatorRequests(self, n: int, requests: list[int]) -> int:
        floor = time = 0
        for target in requests:
            time += abs(target - floor)
            floor = target
        return time
