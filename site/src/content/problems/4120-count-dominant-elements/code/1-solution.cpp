class Solution {
public:
    int countDominantElements(vector<int>& nums) {
        int n = nums.size(), count = 0;
        for (int i = 0; i < n; i++) {
            int sum = 0, neighbours = 0;
            if (i > 0) sum += nums[i - 1], neighbours++;
            if (i + 1 < n) sum += nums[i + 1], neighbours++;
            if (nums[i] * neighbours >= sum) count++;   // no division
        }
        return count;
    }
};
