class Solution {
public:
    bool checkPrimeFrequency(vector<int>& nums) {
        // Precompute primes up to 100 (max frequency)
        vector<bool> isPrime(101, true);
        isPrime[0] = isPrime[1] = false;
        for (int i = 2; i <= 100; i++) {
            if (isPrime[i]) {
                for (int j = i * i; j <= 100; j += i) {
                    isPrime[j] = false;
                }
            }
        }

        // Count frequencies (values 0-100)
        vector<int> freq(101, 0);
        for (int num : nums) {
            freq[num]++;
        }

        // Check frequencies
        for (int count : freq) {
            if (count > 0 && isPrime[count]) {
                return true;
            }
        }
        return false;
    }
};
