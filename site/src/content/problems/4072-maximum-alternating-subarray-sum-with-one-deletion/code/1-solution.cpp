class Solution {
public:
    long long maxAlternatingSum(vector<int>& nums) {
        const long long NONE = -1e18;
        long long plus0 = NONE, minus0 = NONE, plus1 = NONE, minus1 = NONE;
        long long oldPlus = NONE, oldMinus = NONE, best = NONE;   // from two positions back
        for (long long x : nums) {
            long long p0 = x + max(0LL, minus0);
            long long m0 = plus0 - x;
            long long p1 = x + max(minus1, oldMinus);
            long long m1 = max(plus1, oldPlus) - x;
            oldPlus = plus0;
            oldMinus = minus0;
            plus0 = p0; minus0 = m0; plus1 = p1; minus1 = m1;
            best = max({best, p0, m0, p1, m1});
        }
        return best;
    }
};
