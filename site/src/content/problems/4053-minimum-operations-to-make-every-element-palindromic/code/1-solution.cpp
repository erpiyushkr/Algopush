class Solution {
    static const vector<vector<int>>& palindromes() {
        static const vector<vector<int>> lists = [] {
            vector<vector<int>> out(2);              // even, odd
            for (int len = 1; len <= 9; len++) {
                int low = 1;
                for (int i = 1; i < (len + 1) / 2; i++) low *= 10;
                for (int half = low; half < low * 10; half++) {
                    int p = half;
                    for (int h = len % 2 ? half / 10 : half; h > 0; h /= 10) p = p * 10 + h % 10;
                    out[p % 2].push_back(p);
                }
            }
            return out;
        }();
        return lists;
    }

public:
    long long minOperations(vector<int>& nums) {
        long long total = 0;
        for (int x : nums) {
            const vector<int>& list = palindromes()[x % 2];
            auto it = lower_bound(list.begin(), list.end(), x);
            int best = INT_MAX;
            if (it != list.end()) best = *it - x;
            if (it != list.begin()) best = min(best, x - *prev(it));
            total += best / 2;
        }
        return total;
    }
};
