class Solution {
public:
    vector<string> divideString(string s, int k, char fill) {
        vector<string> res;
        int start = 0;
        int end = k - 1;
        int n = s.length();

        while (end < n) {
            res.push_back(s.substr(start, k));
            start = end + 1;
            end += k;
        }

        if (start < n) {
            string last = s.substr(start);
            while (last.length() < k) {
                last += fill;
            }
            res.push_back(last);
        }

        return res;
    }
};
