class Solution {
public:
    int sumDecoded(vector<long long>& nums) {
        const long long MOD = 1'000'000'007;
        long long sum = 0;
        for (long long value : nums) {
            int width = value % 10;
            string digits = to_string(value / 10);
            long long x = stoll(digits.substr(0, width));
            long long y = stoll(digits.substr(width));

            long long power = 1;
            for (; y > 0; y >>= 1) {              // repeated squaring
                if (y & 1) power = power * x % MOD;
                x = x * x % MOD;
            }
            sum = (sum + power) % MOD;
        }
        return sum;
    }
};
