class Solution {
    public int countGoodArrays(int[] nums) {
        final int MOD = 1_000_000_007;
        long[] ways = new long[102];
        for (int v = 1; v <= nums[0]; v++) ways[v] = 1;
        for (int i = 1; i < nums.length; i++) {
            long[] next = new long[102];
            for (int v = 1; v <= nums[i]; v++)
                next[v] = (ways[v - 1] + ways[v] + ways[v + 1]) % MOD;
            ways = next;
        }
        long total = 0;
        for (long w : ways) total += w;
        return (int) (total % MOD);
    }
}
