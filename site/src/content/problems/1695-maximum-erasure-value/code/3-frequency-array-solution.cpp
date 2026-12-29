class Solution {
public:
    int maximumUniqueSubarray(vector<int>& nums) {
        vector<bool> freq(10001, false);
        int maxSum = 0, currentSum = 0;
        int left = 0, n = nums.size();

        for (int right = 0; right < n; right++) {
            while (freq[nums[right]]) {
                freq[nums[left]] = false;
                currentSum -= nums[left];
                left++;
            }
            freq[nums[right]] = true;
            currentSum += nums[right];
            maxSum = max(maxSum, currentSum);
        }
        return maxSum;
    }
};
