class Solution {
public:
    long long maxSum(vector<int>& nums, int k, int mul) {
        sort(nums.rbegin(), nums.rend());
        long long total = 0;
        for (int i = 0; i < k; i++)
            total += (long long)nums[i] * max(mul - i, 1);   // never below 1
        return total;
    }
};
