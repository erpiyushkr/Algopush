class Solution:
    def divideString(self, s: str, k: int, fill: str) -> List[str]:
        res = []
        current = []

        for c in s:
            current.append(c)
            if len(current) == k:
                res.append(''.join(current))
                current = []

        if current:
            res.append(''.join(current) + fill * (k - len(current)))

        return res
