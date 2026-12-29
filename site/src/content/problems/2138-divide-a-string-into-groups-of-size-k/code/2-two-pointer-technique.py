class Solution:
    def divideString(self, s: str, k: int, fill: str) -> List[str]:
        res = []
        start = 0
        n = len(s)

        while start < n:
            end = start + k
            if end <= n:
                res.append(s[start:end])
            else:
                group = s[start:]
                group += fill * (k - len(group))
                res.append(group)
            start = end

        return res
