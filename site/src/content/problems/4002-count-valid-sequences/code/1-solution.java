class Solution {
    private static final long MOD = 1_000_000_007L;

    public int countValidSequences(int n, int k) {
        long[] f = new long[n + 1];
        f[0] = 1;
        for (int i = 1; i <= n; i++) f[i] = f[i - 1] * i % MOD;

        long answer = choose(f, n - 1, k - 1);             // all sequences
        if ((n - k) % 2 == 0) {
            int m = (n - k) / 2;
            answer += MOD - choose(f, m + k - 1, k - 1);   // only odd numbers
        }
        return (int) (answer % MOD);
    }

    private long choose(long[] f, int a, int b) {
        return f[a] * power(f[b] * f[a - b] % MOD, MOD - 2) % MOD;
    }

    private long power(long x, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, x = x * x % MOD) {
            if ((e & 1) == 1) r = r * x % MOD;
        }
        return r;
    }
}
