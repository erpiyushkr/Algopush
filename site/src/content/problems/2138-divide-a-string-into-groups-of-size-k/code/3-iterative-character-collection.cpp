class Solution {
public:
    vector<string> divideString(string s, int k, char fill) {
        vector<string> res;
        string current;

        for (char c : s) {
            current += c;
            if (current.size() == k) {
                res.push_back(current);
                current = "";
            }
        }

        if (!current.empty()) {
            while (current.size() < k) {
                current += fill;
            }
            res.push_back(current);
        }

        return res;
    }
};
