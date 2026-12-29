class Solution {
public:
    long long splitArray(vector<int>& nums) {
        int n = nums.size();
        if (n == 0) return 0;

        // Create sieve array
        vector<bool> isPrime(n, true);
        if (n > 0) isPrime[0] = false; // index 0 is not prime
        if (n > 1) isPrime[1] = false; // index 1 is not prime

        // Sieve of Eratosthenes
        for (int i = 2; i * i < n; i++) {
            if (isPrime[i]) {
                for (int j = i * i; j < n; j += i) {
                    isPrime[j] = false;
                }
            }
        }

        long long sumA = 0, sumB = 0;
        for (int i = 0; i < n; i++) {
            if (isPrime[i]) {
                sumA += nums[i];
            } else {
                sumB += nums[i];
            }
        }
        return abs(sumA - sumB);
    }
};
