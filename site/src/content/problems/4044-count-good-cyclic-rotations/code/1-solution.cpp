class Solution {
public:
    int countGoodRotations(vector<int>& nums) {
        int n = nums.size(), half = n / 2, answer = 0;
        long long total = 0, window = 0;
        for (int i = 0; i < n; i++) {
            total += nums[i];
            if (i < half) window += nums[i];
        }
        for (int i = 0; i < n; i++) {
            if (2 * window > total) answer++;
            window += nums[(i + half) % n] - nums[i];
        }
        return answer;
    }
};
