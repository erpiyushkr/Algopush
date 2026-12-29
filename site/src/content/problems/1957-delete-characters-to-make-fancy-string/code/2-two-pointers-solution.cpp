class Solution {
public:
    string makeFancyString(string s) {
        int writer = 0, count = 0;
        for (int reader = 0; reader < s.size(); ++reader) {
            if (reader > 0 && s[reader] == s[reader-1]) {
                count++;
            } else {
                count = 1;
            }
            if (count < 3) {
                s[writer++] = s[reader];
            }
        }
        return s.substr(0, writer);
    }
};
