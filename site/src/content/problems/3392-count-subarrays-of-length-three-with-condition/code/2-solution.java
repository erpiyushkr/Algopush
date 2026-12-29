class Solution {
    public int countSubarrays(int[] nums) {
        int count = 0;
        int n = nums.length;

        // Slide a window of size 3 through the array
        for (int end = 2; end < n; end++) {
            int start = end - 2;
            // Using multiplication to avoid integer division issues
            if (2 * (nums[start] + nums[end]) == nums[start+1]) {
                count++;
            }
        }

        return count;
    }
}
