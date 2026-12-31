from collections import Counter

class Solution:
    def findGoodIntegers(self, n: int) -> list[int]:
        cubes = [i ** 3 for i in range(1, 1001)]
        ways = Counter()
        for i, a in enumerate(cubes):
            for b in cubes[i:]:
                if a + b > n:
                    break
                ways[a + b] += 1
        return sorted(x for x, count in ways.items() if count >= 2)
