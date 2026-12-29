class Solution {
public:
    long long rob(vector<int>& nums, vector<int>& colors) {
        long long take = 0, skip = 0;              // last house robbed or not
        for (size_t i = 0; i < nums.size(); i++) {
            long long best = max(take, skip);
            bool same = i > 0 && colors[i] == colors[i - 1];
            take = (same ? skip : best) + nums[i];
            skip = best;
        }
        return max(take, skip);
    }
};
