class Solution:
    def minOperations(self, nums: list[int], locked: list[int], k: int) -> int:
        n = len(nums)
        unlocks = start = largest = 0
        for i, x in enumerate(nums):
            largest = max(largest, x)
            if largest == i + 1:             # block ends here
                if i > start:
                    unlocks += sum(locked[start:i + 1])
                start = i + 1
        if unlocks > k:
            return -1

        tree = [0] * (n + 1)
        inversions = 0
        for i, value in enumerate(nums):
            x, not_larger = value, 0
            while x > 0:
                not_larger += tree[x]
                x -= x & -x
            inversions += i - not_larger     # earlier values that are larger
            x = value
            while x <= n:
                tree[x] += 1
                x += x & -x
        return unlocks + inversions
