class Solution:
    def minEnergy(self, n: int, brightness: int, intervals: list[list[int]]) -> int:
        moments = set()
        for start, end in intervals:
            moments.update(range(start, end + 1))
        bulbs = 1
        while 3 * bulbs < brightness:
            bulbs += 1
        return bulbs * len(moments)
