class Solution {
public:
    vector<int> getMaximumXor(vector<int>& nums, int maximumBit) {
        int n = nums.size();
        int max_val = (1 << maximumBit) - 1;
        vector<int> ans(n);
        int cumulative_xor = 0;

        for (int i = n - 1; i >= 0; i--) {
            cumulative_xor ^= nums[n - 1 - i];
            ans[i] = max_val ^ cumulative_xor;
        }

        return ans;
    }
};
