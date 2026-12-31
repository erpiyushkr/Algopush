class Solution:
    def elevatorRequests(self, n: int, requests: list[int]) -> int:
        floor = time = 0
        for target in requests:
            while floor != target:
                floor += 1 if floor < target else -1
                time += 1
        return time
