class Solution {
public:
    long long maximumValue(int n, int s, int m) {
        if (n == 1) return s;
        long long climbs = n / 2;
        return s + climbs * m - (climbs - 1);     // one step down between climbs
    }
};
