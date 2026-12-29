class Solution:
    def canTransform(self, source: list[int], target: list[int]) -> bool:
        a = source[:]
        for j in range(len(a) - 1):
            i, delta = j + 1, target[j]
            a[i] = a[i] + a[j] - delta      # neighbour takes the difference
            a[j] = delta                    # this position is now correct
        return a == target
