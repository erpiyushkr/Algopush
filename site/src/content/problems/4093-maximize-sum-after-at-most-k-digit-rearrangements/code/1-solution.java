class Solution {
    public long maximizeSum(int[] nums, int k) {
        int n = nums.length;
        long sum = 0;
        long[] gains = new long[n];
        for (int i = 0; i < n; i++) {
            int[] count = new int[10];
            for (int x = nums[i]; x > 0; x /= 10) count[x % 10]++;
            long best = 0;
            for (int d = 9; d >= 0; d--) {
                while (count[d]-- > 0) best = best * 10 + d;
            }
            gains[i] = best - nums[i];
            sum += nums[i];
        }
        Arrays.sort(gains);
        for (int i = 0; i < k; i++) sum += gains[n - 1 - i];
        return sum;
    }
}
