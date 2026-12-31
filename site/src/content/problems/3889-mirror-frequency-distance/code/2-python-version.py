class Solution:
    def mirrorFrequency(self, s: str) -> int:
        def mirror(c: str) -> str:
            first, last = ("0", "9") if c.isdigit() else ("a", "z")
            return chr(ord(first) + ord(last) - ord(c))

        done, total = set(), 0
        for c in s:
            if c not in done:
                m = mirror(c)
                done |= {c, m}
                total += abs(s.count(c) - s.count(m))
        return total
