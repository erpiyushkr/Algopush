class Solution {
public:
    long long findPermutationDifference(string s, string t) {
        int diff[26] = {};
        long long waiting = 0, total = 0;
        auto change = [&](char c, int by) {
            int& d = diff[c - 'a'];
            waiting -= abs(d);
            d += by;
            waiting += abs(d);
        };
        for (size_t i = 0; i < s.size(); i++) {
            change(s[i], 1);
            change(t[i], -1);
            total += waiting;   // one step for every open pair
        }
        return total;
    }
};
