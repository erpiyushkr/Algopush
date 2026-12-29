class Solution {
public:
    vector<int> getMaximumXor(vector<int>& nums, int maximumBit) {
        int n = nums.size();
        int max_val = (1 << maximumBit) - 1;
        vector<int> prefix(n + 1, 0);
        vector<int> ans(n);

        // Compute prefix XOR
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] ^ nums[i];
        }

        // Compute answers in reverse
        for (int i = 0; i < n; i++) {
            ans[i] = max_val ^ prefix[n - i];
        }

        return ans;
    }
};
