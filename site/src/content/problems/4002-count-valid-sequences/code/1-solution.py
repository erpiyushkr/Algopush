class Solution:
    def countValidSequences(self, n: int, k: int) -> int:
        MOD = 10**9 + 7
        f = [1] * (n + 1)
        for i in range(1, n + 1):
            f[i] = f[i - 1] * i % MOD

        def choose(a: int, b: int) -> int:
            return f[a] * pow(f[b] * f[a - b], -1, MOD) % MOD

        answer = choose(n - 1, k - 1)                  # all sequences
        if (n - k) % 2 == 0:
            m = (n - k) // 2
            answer -= choose(m + k - 1, k - 1)         # only odd numbers
        return answer % MOD
