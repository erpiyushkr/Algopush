class Solution {
public:
    int longestSubarray(vector<int>& nums, int k) {
        int n = nums.size(), best = 0;
        auto mod = [&](int x) { return (x % k + k) % k; };
        vector<int> seen(k, -1);          // seen[r] == l: r belongs to this left end
        for (int l = 0; l < n; l++) {
            int sum = 0;
            for (int r = l; r < n; r++) {
                sum = mod(sum + nums[r]);
                seen[mod(2 * nums[r])] = l;
                if (sum == 0 || seen[sum] == l) best = max(best, r - l + 1);
            }
        }
        return best;
    }
};
