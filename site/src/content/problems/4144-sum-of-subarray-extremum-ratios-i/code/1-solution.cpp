class Solution {
public:
    double extremumRatioSum(vector<int>& nums) {
        double sum = 0;
        for (size_t l = 0; l < nums.size(); l++) {
            int mx = nums[l], mn = nums[l];
            for (size_t r = l; r < nums.size(); r++) {
                mx = max(mx, nums[r]);
                mn = min(mn, nums[r]);
                sum += (double)mx / mn;      // not an integer division
            }
        }
        return sum;
    }
};
