class Solution {
public:
    int countSubarrays(vector<int>& nums) {
        int count = 0;
        int n = nums.size();

        // Slide a window of size 3 through the array
        for (int end = 2; end < n; end++) {
            int start = end - 2;
            // Check the condition for the current window
            if (2 * (nums[start] + nums[end]) == nums[start+1]) {
                count++;
            }
        }

        return count;
    }
};
