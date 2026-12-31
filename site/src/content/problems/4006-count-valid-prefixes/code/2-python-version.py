class Solution:
    def countValidPrefixes(self, s: str) -> int:
        prefixes = [s[:i] for i in range(1, len(s) + 1)]
        return sum(abs(p.count("0") - p.count("1")) <= 1 for p in prefixes)
