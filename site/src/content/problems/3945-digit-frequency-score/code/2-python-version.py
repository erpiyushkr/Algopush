from collections import Counter

class Solution:
    def digitFrequencyScore(self, n: int) -> int:
        count = Counter(str(n))
        return sum(int(digit) * times for digit, times in count.items())
