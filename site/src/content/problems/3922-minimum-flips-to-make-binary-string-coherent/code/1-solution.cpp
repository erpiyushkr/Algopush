class Solution {
public:
    int minFlips(string s) {
        int ones = count(s.begin(), s.end(), '1');
        int zeros = s.size() - ones;
        int keep = 1;                                 // ones that may stay
        if (s.size() > 1 && s.front() == '1' && s.back() == '1') keep = 2;
        return min(zeros, max(0, ones - keep));
    }
};
