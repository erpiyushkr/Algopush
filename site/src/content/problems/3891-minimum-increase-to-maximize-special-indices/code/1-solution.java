class Solution {
    public long minIncrease(int[] nums) {
        int n = nums.length;
        long sum = 0;
        int last = n % 2 == 1 ? n - 2 : n - 3;     // last odd peak
        for (int i = 1; i <= last; i += 2) sum += cost(nums, i);
        long best = sum;
        if (n % 2 == 0)
            for (int i = last; i >= 1; i -= 2) {   // move a peak to the right
                sum += cost(nums, i + 1) - cost(nums, i);
                best = Math.min(best, sum);
            }
        return best;
    }

    private int cost(int[] nums, int i) {
        return Math.max(0, Math.max(nums[i - 1], nums[i + 1]) + 1 - nums[i]);
    }
}
