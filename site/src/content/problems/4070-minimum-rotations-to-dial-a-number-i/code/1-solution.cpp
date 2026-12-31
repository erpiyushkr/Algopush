class Solution {
public:
    int minRotations(string s) {
        int total = 0;
        char at = '0';
        for (char c : s) {
            int d = abs(c - at);
            total += min(d, 10 - d);
            at = c;
        }
        return total;
    }
};
