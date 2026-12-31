class Solution {
public:
    int longestBalanced(string s) {
        int n = s.size(), ones = count(s.begin(), s.end(), '1');
        int limit = 2 * min(ones, n - ones), best = 0;
        vector<array<int, 2>> first(2 * n + 5, {-1, -1});   // two positions
        int p = n + 2;                                      // shifted, never negative
        first[p][0] = 0;
        for (int i = 1; i <= n; i++) {
            p += s[i - 1] == '1' ? 1 : -1;
            for (int q : {p, p - 2, p + 2})
                for (int start : first[q])
                    if (start >= 0 && i - start <= limit) {
                        best = max(best, i - start);
                        break;
                    }
            if (first[p][0] < 0) first[p][0] = i;
            else if (first[p][1] < 0) first[p][1] = i;
        }
        return best;
    }
};
