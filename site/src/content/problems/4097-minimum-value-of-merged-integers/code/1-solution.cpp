class Solution {
public:
    int minMergedInteger(vector<int>& nums) {
        int best = INT_MAX;
        for (size_t i = 0; i < nums.size(); i += 2) {
            int shift = 1;
            while (shift <= nums[i + 1]) shift *= 10;   // one zero per digit
            best = min(best, nums[i] * shift + nums[i + 1]);
        }
        return best;
    }
};
