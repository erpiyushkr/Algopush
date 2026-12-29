class Solution {
public:
    bool canMakeSubsequence(string s, string t) {
        int n = s.size(), exact = 0, changed = 0;   // matched letters of s
        for (char c : t) {
            if (s[changed] == c) changed++;
            changed = max(changed, exact + 1);      // replace s[exact] by c
            if (s[exact] == c) exact++;
            if (changed == n) return true;          // changed is never behind exact
        }
        return false;
    }
};
