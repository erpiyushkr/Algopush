class Solution {
public:
    long long countValidSubstrings(string s) {
        long long total = 0;
        int last = -1;                       // start of the last "abc"
        for (int i = 0; i < (int)s.size(); i++) {
            if (i >= 2 && s[i - 2] == 'a' && s[i - 1] == 'b' && s[i] == 'c') last = i - 2;
            total += i - last;
        }
        return total;
    }
};
