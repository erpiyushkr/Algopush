class Solution {
public:
    int countKthRoots(int l, int r, int k) {
        if (k == 1) return r - l + 1;
        int answer = 0;
        for (long long x = 0; ; x++) {
            long long power = 1;
            for (int i = 0; i < k; i++) {
                power *= x;
                if (power > r) return answer;   // all later powers are larger
            }
            if (power >= l) answer++;
        }
    }
};
