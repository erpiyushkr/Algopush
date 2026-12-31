class Solution {
public:
    long long minIncrease(vector<int>& nums) {
        int n = nums.size();
        auto cost = [&](int i) -> long long {
            return max(0, max(nums[i - 1], nums[i + 1]) + 1 - nums[i]);
        };
        long long sum = 0;
        int last = n % 2 ? n - 2 : n - 3;          // last odd peak
        for (int i = 1; i <= last; i += 2) sum += cost(i);
        long long best = sum;
        if (n % 2 == 0)
            for (int i = last; i >= 1; i -= 2) {   // move a peak to the right
                sum += cost(i + 1) - cost(i);
                best = min(best, sum);
            }
        return best;
    }
};
