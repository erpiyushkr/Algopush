class Solution {
public:
    int maxLevel(int x, int fastRate, int slowRate, int t) {
        int fast = min(max(0, 70 - x), t / fastRate);
        x += fast;
        t -= fast * fastRate;
        if (x >= 70) x = min(100, x + t / slowRate);   // only after level 70
        return x;
    }
};
