class Solution {
public:
    int maximumUniqueSubarray(vector<int>& nums) {
        unordered_set<int> unique;
        int maxSum = 0, currentSum = 0;
        int i = 0, j = 0;
        int n = nums.size();

        while (j < n) {
            if (unique.find(nums[j]) == unique.end()) {
                unique.insert(nums[j]);
                currentSum += nums[j];
                maxSum = max(maxSum, currentSum);
                j++;
            } else {
                unique.erase(nums[i]);
                currentSum -= nums[i];
                i++;
            }
        }
        return maxSum;
    }
};
