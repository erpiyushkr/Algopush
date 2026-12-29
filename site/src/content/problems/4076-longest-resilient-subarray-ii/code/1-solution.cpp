class Solution {
public:
    int resilientSubarray(vector<int>& nums, int k) {
        int n = nums.size(), best = 1;
        for (int i = 0; i < n; ) {
            int r = nums[i] % k, j = i;
            while (j < n && nums[j] % k == r) j++;
            int p = k / gcd(r, k);              // gcd(0, k) is k
            best = max(best, 1 + (j - i - 1) / p * p);
            i = j;
        }
        return best;
    }
};
