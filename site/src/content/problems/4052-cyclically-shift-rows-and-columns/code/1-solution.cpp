class Solution {
public:
    vector<vector<int>> cyclicShift(int n, vector<vector<int>>& grid, vector<int>& rowShift, vector<int>& colShift) {
        vector<vector<int>> result(n, vector<int>(n));
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                int r = (i + colShift[j]) % n;   // row before the column shift
                int c = (j + rowShift[r]) % n;   // column before the row shift
                result[i][j] = grid[r][c];
            }
        }
        return result;
    }
};
