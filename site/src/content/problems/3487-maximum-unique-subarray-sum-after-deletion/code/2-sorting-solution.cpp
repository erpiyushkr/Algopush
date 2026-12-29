class Solution {
public:
    int maxSum(vector<int>& nums) {
        sort(nums.rbegin(), nums.rend());
        int total = nums[0];  // keep at least the largest element

        for (int i = 1; i < nums.size() && nums[i] > 0; i++) {
            if (nums[i] != nums[i - 1]) {
                total += nums[i];
            }
        }

        return total;
    }
};
