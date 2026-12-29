class Solution {
    public int minimumCost(int[] nums, int k) {
        final long MOD = 1_000_000_007L;
        long sum = 0;
        for (int x : nums) sum += x;
        long c = (sum + k - 1) / k - 1;            // number of refills
        long a = c, b = c + 1;
        if (a % 2 == 0) a /= 2;                    // one factor is always even
        else b /= 2;
        return (int) ((a % MOD) * (b % MOD) % MOD);
    }
}
