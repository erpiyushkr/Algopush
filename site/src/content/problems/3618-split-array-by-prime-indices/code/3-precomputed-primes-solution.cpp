class Solution {
private:
    vector<bool> primes;
    bool computed = false;

    void computePrimes(int max_n) {
        primes = vector<bool>(max_n + 1, true);
        if (max_n >= 0) primes[0] = false;
        if (max_n >= 1) primes[1] = false;
        for (int i = 2; i * i <= max_n; i++) {
            if (primes[i]) {
                for (int j = i * i; j <= max_n; j += i) {
                    primes[j] = false;
                }
            }
        }
        computed = true;
    }

public:
    long long splitArray(vector<int>& nums) {
        int n = nums.size();
        if (!computed || n >= primes.size()) {
            computePrimes(100000); // max constraint
        }

        long long sumA = 0, sumB = 0;
        for (int i = 0; i < n; i++) {
            if (primes[i]) {
                sumA += nums[i];
            } else {
                sumB += nums[i];
            }
        }
        return abs(sumA - sumB);
    }
};
