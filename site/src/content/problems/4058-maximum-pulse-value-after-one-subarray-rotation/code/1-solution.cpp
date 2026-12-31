class Solution {
public:
    long long maxValue(vector<int>& nums) {
        const long long NONE = -1e18;
        long long top[2] = {0, NONE};       // largest prefix sum at even and odd positions
        long long p = 0, gain = 0;
        for (int i = 1; i <= (int) nums.size(); i++) {
            p += i % 2 ? nums[i - 1] : -nums[i - 1];
            gain = max(gain, top[i % 2] - p);
            top[i % 2] = max(top[i % 2], p);
        }
        return p + 2 * gain;
    }
};
