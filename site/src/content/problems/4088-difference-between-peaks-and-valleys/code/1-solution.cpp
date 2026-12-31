class Solution {
public:
    int peakValleyDifference(vector<int>& nums) {
        int result = 0;
        for (size_t i = 1; i + 1 < nums.size(); i++) {
            int left = nums[i - 1], x = nums[i], right = nums[i + 1];
            if (x > left && x > right) result += x;
            else if (x < left && x < right) result -= x;
        }
        return result;
    }
};
