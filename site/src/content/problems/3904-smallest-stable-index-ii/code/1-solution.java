class Solution {
    public int firstStableIndex(int[] nums, int k) {
        int n = nums.length;
        int[] low = nums.clone();                // smallest from i to the end
        for (int i = n - 2; i >= 0; i--) low[i] = Math.min(low[i], low[i + 1]);
        int high = 0;                            // largest from the start to i
        for (int i = 0; i < n; i++) {
            high = Math.max(high, nums[i]);
            if (high - low[i] <= k) return i;
        }
        return -1;
    }
}
