class Solution {
    public long maxSubarraySum(int[] nums, int k) {
        int largest = Integer.MIN_VALUE;
        for (int x : nums) largest = Math.max(largest, x);
        if (largest <= 0) return largest / k;        // rounds towards zero

        long cur = 0, best = 0;                      // Kadane
        for (int x : nums) {
            cur = Math.max(cur, 0) + x;
            best = Math.max(best, cur);
        }
        return best * k;
    }
}
