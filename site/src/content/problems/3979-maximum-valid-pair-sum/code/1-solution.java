class Solution {
    public int maxValidPairSum(int[] nums, int k) {
        int left = 0, best = 0;
        for (int j = k; j < nums.length; j++) {
            left = Math.max(left, nums[j - k]);  // best partner so far
            best = Math.max(best, left + nums[j]);
        }
        return best;
    }
}
