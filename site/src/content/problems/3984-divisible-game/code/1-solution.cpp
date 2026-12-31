class Solution {
public:
    int divisibleGame(vector<int>& nums) {
        set<int> primes = {2};
        for (int x : nums) {
            for (int p = 2; p * p <= x; p++)
                while (x % p == 0) { primes.insert(p); x /= p; }
            if (x > 1) primes.insert(x);
        }
        long long best = LLONG_MIN, k = 2;
        for (int p : primes) {
            long long run = 0, top = LLONG_MIN;
            for (int x : nums) {
                run = max(run, 0LL) + (x % p == 0 ? x : -x);
                top = max(top, run);
            }
            if (top > best) { best = top; k = p; }
        }
        const long long MOD = 1000000007;
        return ((best * k) % MOD + MOD) % MOD;
    }
};
