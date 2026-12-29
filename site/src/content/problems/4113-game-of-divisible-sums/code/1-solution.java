class Solution {
    public long maxDifference(int[] nums) {
        int n = nums.length;
        long next1 = 0, next2 = 0;          // best[i + 1], best[i + 2]
        for (int i = n - 1; i >= 0; i--) {
            long best = lead(nums[i], next1);
            if (i + 1 < n) {
                best = Math.max(best, lead((long) nums[i] + nums[i + 1], next2));
            }
            next2 = next1;
            next1 = best;
        }
        return next1;
    }

    private long lead(long sum, long rest) {
        return sum % 3 == 0 ? sum - rest : sum + rest;
    }
}
