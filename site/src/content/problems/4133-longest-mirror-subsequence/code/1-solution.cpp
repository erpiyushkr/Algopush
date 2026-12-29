class Solution {
public:
    int longestMirrorSubsequence(vector<int>& nums) {
        int n = nums.size(), half = n / 2;
        using Sums = bitset<1001>;                 // at most 25 * 40
        vector<vector<Sums>> left(n + 1, vector<Sums>(half + 1));
        vector<vector<Sums>> right = left;
        left[0][0][0] = right[n][0][0] = 1;

        for (int m = 0; m < n; m++) {
            for (int c = 0; c <= half; c++) {
                left[m + 1][c] = left[m][c];
                if (c > 0) left[m + 1][c] |= left[m][c - 1] << (nums[m] + 20);
            }
        }
        for (int m = n - 1; m >= 0; m--) {
            for (int c = 0; c <= half; c++) {
                right[m][c] = right[m + 1][c];
                if (c > 0) right[m][c] |= right[m + 1][c - 1] << (nums[m] + 20);
            }
        }

        int best = 1;
        for (int m = 0; m < n; m++) {
            for (int c = 1; c <= half; c++) {
                if ((left[m][c] & right[m][c]).any()) best = max(best, 2 * c);
                if ((left[m][c] & right[m + 1][c]).any()) best = max(best, 2 * c + 1);
            }
        }
        return best;
    }
};
