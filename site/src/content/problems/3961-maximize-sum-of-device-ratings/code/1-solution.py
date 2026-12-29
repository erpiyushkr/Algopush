from heapq import nsmallest

class Solution:
    def maxRatings(self, units: list[list[int]]) -> int:
        if len(units[0]) == 1:
            return sum(device[0] for device in units)
        pairs = [nsmallest(2, device) for device in units]
        smallest = min(first for first, _ in pairs)
        seconds = [second for _, second in pairs]
        return sum(seconds) - min(seconds) + smallest    # the collector
