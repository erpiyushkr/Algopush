class Solution {
    private static final long MOD = 1_000_000_007L;

    public int countValidStrings(int n, int k) {
        return (int) (power(26, k) * power(25, n - k) % MOD);
    }

    private long power(long base, int exponent) {
        long result = 1;
        while (exponent > 0) {
            if ((exponent & 1) == 1) result = result * base % MOD;
            base = base * base % MOD;
            exponent >>= 1;
        }
        return result;
    }
}
