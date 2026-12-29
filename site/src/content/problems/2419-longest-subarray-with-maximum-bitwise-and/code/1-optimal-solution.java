class Solution {
    public int longestSubarray(int[] nums) {
        // Find the maximum value
        int max_val = Integer.MIN_VALUE;
        for (int num : nums) {
            if (num > max_val) max_val = num;
        }

        int max_len = 0;
        int curr_len = 0;
        for (int num : nums) {
            if (num == max_val) {
                curr_len++;
                max_len = Math.max(max_len, curr_len);
            } else {
                curr_len = 0;
            }
        }

        return max_len;
    }
}
