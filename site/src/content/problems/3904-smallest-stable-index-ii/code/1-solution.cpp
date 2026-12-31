class Solution {
public:
    int firstStableIndex(vector<int>& nums, int k) {
        int n = nums.size();
        vector<int> low = nums;                  // smallest from i to the end
        for (int i = n - 2; i >= 0; i--) low[i] = min(low[i], low[i + 1]);
        int high = 0;                            // largest from the start to i
        for (int i = 0; i < n; i++) {
            high = max(high, nums[i]);
            if (high - low[i] <= k) return i;
        }
        return -1;
    }
};
