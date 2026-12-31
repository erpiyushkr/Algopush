class Solution:
    def findGoodIntegers(self, n: int) -> list[int]:
        cubes = [i ** 3 for i in range(1, 1001) if i ** 3 < n]
        sums = sorted(a + b for i, a in enumerate(cubes)
                      for b in cubes[i:] if a + b <= n)
        good = []
        for x, y in zip(sums, sums[1:]):
            if x == y and (not good or good[-1] != x):
                good.append(x)
        return good
