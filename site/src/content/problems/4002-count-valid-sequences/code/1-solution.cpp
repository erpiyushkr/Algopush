class Solution {
    static constexpr long long MOD = 1'000'000'007;

    long long power(long long x, long long e) {
        long long r = 1;
        for (; e > 0; e >>= 1, x = x * x % MOD) {
            if (e & 1) r = r * x % MOD;
        }
        return r;
    }

public:
    int countValidSequences(int n, int k) {
        vector<long long> f(n + 1, 1);
        for (int i = 1; i <= n; i++) f[i] = f[i - 1] * i % MOD;
        auto choose = [&](int a, int b) {
            return f[a] * power(f[b] * f[a - b] % MOD, MOD - 2) % MOD;
        };

        long long answer = choose(n - 1, k - 1);           // all sequences
        if ((n - k) % 2 == 0) {
            int m = (n - k) / 2;
            answer += MOD - choose(m + k - 1, k - 1);      // only odd numbers
        }
        return answer % MOD;
    }
};
