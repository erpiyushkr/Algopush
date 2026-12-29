class Solution:
    def getLength(self, nums: list[int]) -> int:
        n, best = len(nums), 1
        for l in range(n):
            if n - l <= best:                    # nothing longer is possible
                break
            count = {}
            groups = [0] * (n + 1)               # groups[c]: values with count c
            most = 0
            for r in range(l, n):
                c = count.get(nums[r], 0) + 1
                count[nums[r]] = c
                if c > 1:
                    groups[c - 1] -= 1
                groups[c] += 1
                most = max(most, c)

                if len(count) == 1 or (
                    most % 2 == 0
                    and groups[most // 2]
                    and groups[most] + groups[most // 2] == len(count)
                ):
                    best = max(best, r - l + 1)
        return best
