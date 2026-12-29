class Solution {
public:
    int minOperations(vector<int>& nums) {
        int n = nums.size();
        int p = find(nums.begin(), nums.end(), 0) - nums.begin();
        bool rising = true, falling = true;
        for (int i = 0; i < n; i++) {
            int a = nums[i], b = nums[(i + 1) % n];
            if (b != (a + 1) % n) rising = false;
            if (a != (b + 1) % n) falling = false;
        }
        int best = INT_MAX;
        if (rising) best = min(p, n - p + 2);                          // 0 or 2 reversals
        if (falling) best = min({best, n - p, (p + 1) % n + 1});       // 1 reversal
        return best == INT_MAX ? -1 : best;
    }
};
