class Solution {
    public int longestSubarray(int[] nums) {
        int max_val = Integer.MIN_VALUE;
        int curr_len = 0;
        int max_len = 0;

        for (int num : nums) {
            if (num > max_val) {
                max_val = num;
                max_len = 1;
                curr_len = 1;
            } else if (num == max_val) {
                curr_len++;
                max_len = Math.max(max_len, curr_len);
            } else {
                curr_len = 0;
            }
        }

        return max_len;
    }
}
