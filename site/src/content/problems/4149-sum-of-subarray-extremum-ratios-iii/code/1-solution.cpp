class Solution {
public:
    long long extremumRatioSum(vector<int>& nums) {
        long long total = 0, run = 0;
        for (size_t i = 0; i < nums.size(); i++) {
            run = i > 0 && nums[i] == nums[i - 1] ? run + 1 : 1;
            total += run;   // equal subarrays that end here
        }
        return total;
    }
};
