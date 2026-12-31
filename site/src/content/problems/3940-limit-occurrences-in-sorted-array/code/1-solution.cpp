class Solution {
public:
    vector<int> limitOccurrences(vector<int>& nums, int k) {
        int w = 0;                           // next position to write
        for (int x : nums)
            if (w < k || nums[w - k] != x) nums[w++] = x;
        nums.resize(w);
        return nums;
    }
};
