class Solution:
    def divideString(self, s: str, k: int, fill: str) -> List[str]:
        n = len(s)
        groups = (n + k - 1) // k  # Ceiling division
        res = []

        for i in range(groups):
            start = i * k
            end = min(start + k, n)
            group = s[start:end]

            # Pad if necessary
            if len(group) < k:
                group += fill * (k - len(group))
            res.append(group)

        return res
