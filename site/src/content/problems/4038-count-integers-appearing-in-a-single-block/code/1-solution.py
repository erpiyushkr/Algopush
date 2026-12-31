from collections import Counter
from itertools import groupby

class Solution:
    def countSpecialIntegers(self, nums: list[int]) -> int:
        blocks = Counter(value for value, _ in groupby(nums))   # one entry for each block
        return sum(count == 1 for count in blocks.values())
