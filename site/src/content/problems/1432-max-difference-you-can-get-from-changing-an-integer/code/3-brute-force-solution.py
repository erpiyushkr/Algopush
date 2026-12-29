class Solution:
    def maxDiff(self, num: int) -> int:
        s = str(num)
        max_val = -10**9
        min_val = 10**9

        for x in '0123456789':
            for y in '0123456789':
                t = s.replace(x, y)
                if t[0] == '0':
                    continue
                val = int(t)
                if val > max_val:
                    max_val = val
                if val < min_val:
                    min_val = val

        return max_val - min_val
