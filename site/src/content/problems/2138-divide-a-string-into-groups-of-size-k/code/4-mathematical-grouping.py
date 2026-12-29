class Solution:
    def divideString(self, s: str, k: int, fill: str) -> List[str]:
        n = len(s)
        groups = (n + k - 1) // k  # Ceiling division
        res = [''] * groups

        for i in range(groups):
            start = i * k
            end = min(start + k, n)
            res[i] = s[start:end]
            if len(res[i]) < k:
                res[i] += fill * (k - len(res[i]))

        return res
