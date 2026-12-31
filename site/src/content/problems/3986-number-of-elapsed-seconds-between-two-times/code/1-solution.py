class Solution:
    def secondsBetweenTimes(self, startTime: str, endTime: str) -> int:
        def seconds(t: str) -> int:
            h, m, s = map(int, t.split(":"))
            return (h * 60 + m) * 60 + s

        return seconds(endTime) - seconds(startTime)
