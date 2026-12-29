class Solution:
    def longestMirrorSubsequence(self, nums: list[int]) -> int:
        n, half = len(nums), len(nums) // 2

        def build(values: list[int]) -> list[list[int]]:
            # table[m][c]: bit s is set if c of the first m values sum to s
            table = [[1] + [0] * half]
            for v in values:
                prev = table[-1]
                table.append([prev[0]] + [
                    prev[c] | prev[c - 1] << (v + 20) for c in range(1, half + 1)
                ])
            return table

        left = build(nums)
        right = build(nums[::-1])[::-1]     # right[m]: values from index m on

        best = 1
        for m in range(n):
            for c in range(1, half + 1):
                if left[m][c] & right[m][c]:
                    best = max(best, 2 * c)
                if left[m][c] & right[m + 1][c]:
                    best = max(best, 2 * c + 1)
        return best
