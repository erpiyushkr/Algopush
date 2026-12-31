class Solution {
public:
    int countGoodArrays(vector<int>& nums) {
        const int MOD = 1'000'000'007;
        vector<long long> ways(102, 0);
        for (int v = 1; v <= nums[0]; v++) ways[v] = 1;
        for (size_t i = 1; i < nums.size(); i++) {
            vector<long long> next(102, 0);
            for (int v = 1; v <= nums[i]; v++)
                next[v] = (ways[v - 1] + ways[v] + ways[v + 1]) % MOD;
            ways = move(next);
        }
        long long total = 0;
        for (long long w : ways) total += w;
        return total % MOD;
    }
};
