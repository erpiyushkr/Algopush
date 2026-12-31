class Solution {
public:
    vector<int> findValidElements(vector<int>& nums) {
        int n = nums.size();
        vector<bool> valid(n);
        for (int i = 0, top = 0; i < n; i++)
            if (nums[i] > top) { top = nums[i]; valid[i] = true; }
        for (int i = n - 1, top = 0; i >= 0; i--)
            if (nums[i] > top) { top = nums[i]; valid[i] = true; }

        vector<int> result;
        for (int i = 0; i < n; i++)
            if (valid[i]) result.push_back(nums[i]);
        return result;
    }
};
