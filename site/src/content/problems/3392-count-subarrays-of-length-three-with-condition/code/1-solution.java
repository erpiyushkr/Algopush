class Solution {
    public int countSubarrays(int[] nums) {
        int count = 0;
        int n = nums.length;

        for (int i = 0; i <= n - 3; i++) {
            // Using multiplication to avoid integer division issues
            if (2 * (nums[i] + nums[i+2]) == nums[i+1]) {
                count++;
            }
        }

        return count;
    }
}
