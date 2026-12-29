class Solution {
public:
    bool canPartitionGrid(vector<vector<int>>& grid) {
        int m = grid.size();
        if (m == 0) return false;
        int n = grid[0].size();
        if (n == 0) return false;

        long long total = 0;
        vector<long long> rowSums(m, 0);
        vector<long long> colSums(n, 0);

        for (int i = 0; i < m; ++i) {
            for (int j = 0; j < n; ++j) {
                rowSums[i] += grid[i][j];
                colSums[j] += grid[i][j];
                total += grid[i][j];
            }
        }

        if (total % 2 != 0) return false;
        long long target = total / 2;

        // Check horizontal cuts
        long long rowPrefix = 0;
        for (int i = 0; i < m; ++i) {
            rowPrefix += rowSums[i];
            if (rowPrefix == target && i != m - 1) {
                return true;
            }
        }

        // Check vertical cuts
        long long colPrefix = 0;
        for (int j = 0; j < n; ++j) {
            colPrefix += colSums[j];
            if (colPrefix == target && j != n - 1) {
                return true;
            }
        }

        return false;
    }
};
