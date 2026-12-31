class Solution {
public:
    vector<int> simulateArray(vector<int>& nums, int k) {
        int n = nums.size();
        while (k--) {
            vector<int> next = nums;
            for (int i = 0; i < n; i++) {
                if (i > 0 && nums[i] > nums[i - 1]) next[i]++;
                if (i < n - 1 && nums[i] <= nums[i + 1]) next[i]--;
            }
            nums = move(next);   // the new values become visible now
        }
        return nums;
    }
};
