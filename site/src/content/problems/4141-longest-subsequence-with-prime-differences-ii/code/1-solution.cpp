class Solution {
public:
    int longestGoodSubsequence(vector<int>& nums) {
        auto [low, high] = minmax_element(nums.begin(), nums.end());
        int limit = *high - *low;
        vector<char> prime(limit + 1, 1);
        for (int i = 0; i < min(2, limit + 1); i++) prime[i] = 0;
        for (long long p = 2; p * p <= limit; p++) {
            if (!prime[p]) continue;
            for (long long q = p * p; q <= limit; q += p) prime[q] = 0;
        }

        int n = nums.size(), answer = 1;
        vector<int> best(n, 1);
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (prime[abs(nums[i] - nums[j])]) best[i] = max(best[i], best[j] + 1);
            }
            answer = max(answer, best[i]);
        }
        return answer;
    }
};
