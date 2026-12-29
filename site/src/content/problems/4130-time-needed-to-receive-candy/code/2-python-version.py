class Solution:
    def candyDistribution(self, numAdults: int, numChildren: int) -> int:
        adults, children, time = numAdults, numChildren + 1, 0
        while True:
            for_children = 8 + max(0, 4 - adults)
            if children <= for_children:
                return time
            children -= for_children
            adults = max(0, adults - 4)
            time += 5
