class Solution {
public:
    int maxDiff(int num) {
        string s = to_string(num);
        int maxVal = INT_MIN;
        int minVal = INT_MAX;

        for (char x = '0'; x <= '9'; x++) {
            for (char y = '0'; y <= '9'; y++) {
                string t = s;
                for (char &c : t) {
                    if (c == x) c = y;
                }
                if (t[0] == '0') continue;
                int val = stoi(t);
                if (val > maxVal) maxVal = val;
                if (val < minVal) minVal = val;
            }
        }

        return maxVal - minVal;
    }
};
