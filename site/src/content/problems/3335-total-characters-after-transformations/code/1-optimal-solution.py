class Solution:
    def lengthAfterTransformations(self, s: str, t: int) -> int:
        MOD = 10**9 + 7
        freq = [0] * 26
        for c in s:
            freq[ord(c) - 97] += 1

        for _ in range(t):
            new_freq = [0] * 26
            # 'a' to 'y' move to the next letter
            for i in range(25):
                new_freq[i + 1] = freq[i]
            # 'z' becomes "ab"
            new_freq[0] = freq[25]
            new_freq[1] = (new_freq[1] + freq[25]) % MOD
            freq = new_freq

        return sum(freq) % MOD
