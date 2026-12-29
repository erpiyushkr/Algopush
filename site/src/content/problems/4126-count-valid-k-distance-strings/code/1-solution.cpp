class Solution {
public:
    int countValidStrings(int n, int k) {
        return power(26, k) * power(25, n - k) % MOD;
    }

private:
    static constexpr long long MOD = 1'000'000'007;

    long long power(long long base, int exponent) {
        long long result = 1;
        while (exponent > 0) {
            if (exponent & 1) result = result * base % MOD;
            base = base * base % MOD;
            exponent >>= 1;
        }
        return result;
    }
};
