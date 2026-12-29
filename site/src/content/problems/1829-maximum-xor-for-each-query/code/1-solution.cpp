class Solution {
public:
    vector<int> getMaximumXor(vector<int>& nums, int maximumBit) {
        int n = nums.size();
        vector<int> ans(n);
        int maxK = (1 << maximumBit) - 1;

        for (int i = n - 1; i >= 0; --i) {
            int currentXor = 0;
            for (int j = 0; j <= i; ++j) {
                currentXor ^= nums[j];
            }

            int bestK = 0;
            for (int k = 0; k <= maxK; ++k) {
                if ((currentXor ^ k) > (currentXor ^ bestK)) {
                    bestK = k;
                }
            }
            ans[n - 1 - i] = bestK;
        }

        return ans;
    }
};
