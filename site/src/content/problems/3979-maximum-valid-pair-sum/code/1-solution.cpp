class Solution {
public:
    int maxValidPairSum(vector<int>& nums, int k) {
        int left = 0, best = 0;
        for (int j = k; j < (int)nums.size(); j++) {
            left = max(left, nums[j - k]);       // best partner so far
            best = max(best, left + nums[j]);
        }
        return best;
    }
};
