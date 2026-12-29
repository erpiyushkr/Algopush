class Solution {
public:
    int maximumUniqueSubarray(vector<int>& nums) {
        int n = nums.size();
        vector<int> prefix(n+1, 0);
        for (int i = 0; i < n; i++) {
            prefix[i+1] = prefix[i] + nums[i];
        }

        unordered_map<int, int> last_seen;
        int maxSum = 0;
        int start = 0;

        for (int i = 0; i < n; i++) {
            if (last_seen.count(nums[i]) && last_seen[nums[i]] >= start) {
                start = last_seen[nums[i]] + 1;
            }
            last_seen[nums[i]] = i;
            int currentSum = prefix[i+1] - prefix[start];
            maxSum = max(maxSum, currentSum);
        }
        return maxSum;
    }
};
