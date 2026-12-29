class Solution {
public:
    vector<string> divideString(string s, int k, char fill) {
        int n = s.size();
        int groups = (n + k - 1) / k; // Ceiling division
        vector<string> res(groups);

        for (int i = 0; i < groups; i++) {
            int start = i * k;
            int end = min(start + k, n);
            res[i] = s.substr(start, end - start);

            if (res[i].size() < k) {
                res[i] += string(k - res[i].size(), fill);
            }
        }
        return res;
    }
};
