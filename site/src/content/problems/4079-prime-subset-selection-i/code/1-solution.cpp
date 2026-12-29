class Solution {
public:
    vector<int> maxPrimes(int n, int s) {
        vector<bool> composite(n + 1, false);
        vector<int> answer;
        long long sum = 0;
        for (int p = 2; p <= n; p++) {
            if (composite[p]) continue;
            if (sum + p > s) break;          // all later primes are larger
            sum += p;
            answer.push_back(p);
            for (long long q = (long long)p * p; q <= n; q += p) composite[q] = true;
        }
        return answer;
    }
};
