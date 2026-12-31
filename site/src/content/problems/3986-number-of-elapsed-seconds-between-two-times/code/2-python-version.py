class Solution:
    def secondsBetweenTimes(self, startTime: str, endTime: str) -> int:
        total = 0
        for a, b, size in zip(startTime.split(":"), endTime.split(":"), (3600, 60, 1)):
            total += (int(b) - int(a)) * size
        return total
