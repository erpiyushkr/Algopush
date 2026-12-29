class Solution {
public:
    int minRotations(int n, string s) {
        auto dist = [](int a, int b) {
            int d = abs(a - b);
            return min(d, 10 - d);
        };
        int last = s[n - 1] - '0', prev = 0, total = 0, saving = 0;
        for (char c : s) {
            int digit = c - '0';
            total += dist(prev, digit);
            // reverse the suffix starting here: enter it at the last digit
            saving = max(saving, dist(prev, digit) - dist(prev, last));
            prev = digit;
        }
        return total - saving;
    }
};
