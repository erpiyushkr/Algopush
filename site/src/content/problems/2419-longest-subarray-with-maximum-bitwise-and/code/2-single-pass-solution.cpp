class Solution {
public:
    int longestSubarray(vector<int>& nums) {
        int max_val = INT_MIN;
        int curr_len = 0;
        int max_len = 0;

        for (int num : nums) {
            if (num > max_val) {
                // New maximum found
                max_val = num;
                max_len = 1;
                curr_len = 1;
            } else if (num == max_val) {
                // Continue current segment
                curr_len++;
                max_len = max(max_len, curr_len);
            } else {
                // Reset current segment
                curr_len = 0;
            }
        }

        return max_len;
    }
};
