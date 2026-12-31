class Solution {
public:
    long long maxPairStrength(vector<int>& nums) {
        long long best = 0;
        for (size_t i = 0; i < nums.size(); i++)
            for (size_t j = i + 1; j < nums.size(); j++) {
                int g = gcd(nums[i], nums[j]);
                best = max(best, (long long)(nums[i] / g) * (nums[j] / g));
            }
        return best;
    }
};
