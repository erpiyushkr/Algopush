class Solution:
    def minimumLength(self, s: str) -> int:
        seen = odd = 0
        for c in s:
            bit = 1 << (ord(c) - ord('a'))
            seen |= bit  # the character appears
            odd ^= bit   # flip the parity of its count
        return 2 * bin(seen).count('1') - bin(odd).count('1')
