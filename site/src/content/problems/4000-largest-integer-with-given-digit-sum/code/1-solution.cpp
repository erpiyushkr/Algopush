class Solution {
public:
    int largestInteger(int n, int s) {
        if (s > 9 * n) return -1;
        int number = 0;
        for (int i = 0; i < n; i++) {
            int d = min(9, s);               // the largest digit that fits
            number = number * 10 + d;
            s -= d;
        }
        return number;
    }
};
