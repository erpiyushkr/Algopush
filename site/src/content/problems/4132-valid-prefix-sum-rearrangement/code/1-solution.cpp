class Solution {
public:
    vector<int> rearrangeArray(vector<int>& nums, long long k) {
        int n = nums.size(), i = 0;
        long long sum = 0;
        while (i < n) {
            sum += nums[i];
            if (sum == k) break;
            i++;
        }
        if (i == n) return nums;            // k is never reached
        if (i == n - 1) return {};          // the total is k

        for (int j = i + 1; j < n; j++) {
            if (nums[j] != nums[i]) {
                swap(nums[i], nums[j]);
                return nums;
            }
        }
        for (int j = 0; j < i; j++) {
            if (nums[j] != nums[i]) {
                swap(nums[j], nums[i + 1]);
                return nums;
            }
        }
        return {};                          // all values are equal
    }
};
