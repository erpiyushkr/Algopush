class Solution {
public:
    int resilientSubarray(vector<int>& nums, int k) {
        int n = nums.size(), best = 1;
        for (int l = 0; l < n; l++) {
            int r = nums[l] % k;
            for (int end = l; end < n && nums[end] % k == r; end++)
                if ((end - l) * r % k == 0)          // end - l elements remain
                    best = max(best, end - l + 1);
        }
        return best;
    }
};
