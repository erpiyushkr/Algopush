class Solution {
public:
    long long minCost(string s, vector<int>& cost) {
        long long total = 0;
        vector<long long> freq(26, 0);

        for (int i = 0; i < s.length(); i++) {
            total += cost[i];
            freq[s[i] - 'a'] += cost[i];
        }

        long long max_freq = 0;
        for (int i = 0; i < 26; i++) {
            if (freq[i] > max_freq) {
                max_freq = freq[i];
            }
        }

        return total - max_freq;
    }
};
