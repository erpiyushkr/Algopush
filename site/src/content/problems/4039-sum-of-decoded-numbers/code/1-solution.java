class Solution {
    public int sumDecoded(long[] nums) {
        final long MOD = 1_000_000_007L;
        long sum = 0;
        for (long value : nums) {
            int width = (int) (value % 10);
            String digits = Long.toString(value / 10);
            long x = Long.parseLong(digits.substring(0, width));
            long y = Long.parseLong(digits.substring(width));

            long power = 1;
            for (; y > 0; y >>= 1) {              // repeated squaring
                if ((y & 1) == 1) power = power * x % MOD;
                x = x * x % MOD;
            }
            sum = (sum + power) % MOD;
        }
        return (int) sum;
    }
}
