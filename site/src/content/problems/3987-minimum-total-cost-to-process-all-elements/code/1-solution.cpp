class Solution {
public:
    int minimumCost(vector<int>& nums, int k) {
        const long long MOD = 1'000'000'007;
        long long sum = accumulate(nums.begin(), nums.end(), 0LL);
        long long c = (sum + k - 1) / k - 1;       // number of refills
        long long a = c, b = c + 1;
        if (a % 2 == 0) a /= 2;                    // one factor is always even
        else b /= 2;
        return (a % MOD) * (b % MOD) % MOD;
    }
};
