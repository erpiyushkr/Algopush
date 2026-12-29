class Solution {
public:
    int maxDiff(int num) {
        string s = to_string(num);
        int n = s.size();
        if (n == 1) return 8;

        string maxStr = s;
        char maxTarget = 0;
        for (int i = 0; i < n; i++) {
            if (s[i] != '9') {
                maxTarget = s[i];
                break;
            }
        }
        if (maxTarget) {
            for (int i = 0; i < n; i++) {
                if (maxStr[i] == maxTarget) {
                    maxStr[i] = '9';
                }
            }
        }

        string minStr = s;
        char minTarget = 0;
        char replaceWith = '0';
        if (s[0] != '1') {
            minTarget = s[0];
            replaceWith = '1';
        } else {
            for (int i = 1; i < n; i++) {
                if (s[i] != '0' && s[i] != '1') {
                    minTarget = s[i];
                    replaceWith = '0';
                    break;
                }
            }
        }
        if (minTarget) {
            for (int i = 0; i < n; i++) {
                if (minStr[i] == minTarget) {
                    minStr[i] = replaceWith;
                }
            }
        }

        return stoi(maxStr) - stoi(minStr);
    }
};
