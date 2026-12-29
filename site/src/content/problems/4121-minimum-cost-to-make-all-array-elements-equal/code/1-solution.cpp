class Solution {
public:
    long long minCost(vector<int>& nums) {
        int n = nums.size();
        long long best = LLONG_MAX;
        for (int l = 0; l < n; ) {
            int r = l;
            while (r + 1 < n && nums[r + 1] == nums[l]) r++;

            bool onlyFirst = r == 0, onlyLast = l == n - 1;
            if (!onlyFirst && !onlyLast) {
                best = min(best, (long long)nums[l] * (l + n - 1 - r));
            }
            l = r + 1;
        }
        return best;
    }
};
