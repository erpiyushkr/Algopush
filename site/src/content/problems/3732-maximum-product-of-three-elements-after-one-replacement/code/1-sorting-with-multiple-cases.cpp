class Solution {
public:
    long long maxProduct(vector<int>& nums) {
        int n = nums.size();
        sort(nums.begin(), nums.end());

        long long maxVal = 100000;
        long long minVal = -100000;

        // Case 1: Replace smallest element with max value
        long long case1 = maxVal * nums[n-1] * nums[n-2];

        // Case 2: Replace largest element with max value
        long long case2 = maxVal * nums[0] * nums[1];

        // Case 3: Replace middle element with max value
        long long case3 = maxVal * nums[0] * nums[n-1];

        // Case 4: Replace smallest element with min value
        long long case4 = minVal * nums[n-1] * nums[n-2];

        // Case 5: Replace largest element with min value
        long long case5 = minVal * nums[0] * nums[1];

        // Case 8: Replace a middle element with min value (smallest and largest have opposite signs)
        long long case8 = minVal * nums[0] * nums[n-1];

        // Case 6: Original maximum triple product without replacement
        long long case6 = (long long)nums[n-1] * nums[n-2] * nums[n-3];
        long long case7 = (long long)nums[0] * nums[1] * nums[n-1];

        // Return maximum of all cases
        return max({case1, case2, case3, case4, case5, case6, case7, case8});
    }
};
