class Solution {
    public double extremumRatioSum(int[] nums) {
        double sum = 0;
        for (int l = 0; l < nums.length; l++) {
            int mx = nums[l], mn = nums[l];
            for (int r = l; r < nums.length; r++) {
                mx = Math.max(mx, nums[r]);
                mn = Math.min(mn, nums[r]);
                sum += (double) mx / mn;     // not an integer division
            }
        }
        return sum;
    }
}
