class Solution {
public:
    bool checkPrimeFrequency(vector<int>& nums) {
        // Predefined prime frequencies (2-97)
        unordered_set<int> primes = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37,
                                    41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97};

        unordered_map<int, int> freq;
        for (int num : nums) freq[num]++;

        for (auto& [num, count] : freq) {
            if (primes.find(count) != primes.end()) {
                return true;
            }
        }
        return false;
    }
};
