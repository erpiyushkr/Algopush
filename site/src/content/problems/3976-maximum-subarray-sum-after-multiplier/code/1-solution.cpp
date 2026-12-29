class Solution {
public:
    long long maxSubarraySum(vector<int>& nums, int k) {
        int largest = *max_element(nums.begin(), nums.end());
        if (largest <= 0) return largest / k;        // rounds towards zero

        long long cur = 0, best = 0;                 // Kadane
        for (int x : nums) {
            cur = max(cur, 0LL) + x;
            best = max(best, cur);
        }
        return best * k;
    }
};
