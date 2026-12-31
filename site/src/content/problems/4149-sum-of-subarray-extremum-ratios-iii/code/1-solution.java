class Solution {
    public long extremumRatioSum(int[] nums) {
        long total = 0, run = 0;
        for (int i = 0; i < nums.length; i++) {
            run = i > 0 && nums[i] == nums[i - 1] ? run + 1 : 1;
            total += run;   // equal subarrays that end here
        }
        return total;
    }
}
