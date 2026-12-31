class Solution {
public:
    int minSetBits(vector<int>& nums, int k) {
        const int B = 17, ALL = (1 << B) - 1;
        vector<char> bad(1 << B, 0);
        vector<int> missing(B, -1);                    // last index without this bit
        for (int i = 0; i < (int) nums.size(); i++) {
            int x = 0;
            for (int b = 0; b < B; b++) {
                if (!(nums[i] >> b & 1)) missing[b] = i;
                if (missing[b] <= i - k) x |= 1 << b;  // set in the whole window
            }
            if (i >= k - 1) bad[x] = 1;
        }
        for (int b = 0; b < B; b++)
            for (int m = 0; m <= ALL; m++)
                if (m >> b & 1) bad[m] |= bad[m ^ (1 << b)];
        int best = B + 1;
        for (int y = 1; y <= ALL; y++)
            if (!bad[ALL ^ y]) best = min(best, __builtin_popcount(y));
        return best > B ? -1 : best;
    }
};
