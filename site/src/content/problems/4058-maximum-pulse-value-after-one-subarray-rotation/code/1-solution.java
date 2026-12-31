class Solution {
    public long maxValue(int[] nums) {
        long[] top = {0, -1_000_000_000_000_000_000L};   // largest prefix sum at even and odd positions
        long p = 0, gain = 0;
        for (int i = 1; i <= nums.length; i++) {
            p += i % 2 == 1 ? nums[i - 1] : -nums[i - 1];
            gain = Math.max(gain, top[i % 2] - p);
            top[i % 2] = Math.max(top[i % 2], p);
        }
        return p + 2 * gain;
    }
}
