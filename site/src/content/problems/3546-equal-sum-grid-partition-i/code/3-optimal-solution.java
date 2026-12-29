class Solution {
    public boolean canPartitionGrid(int[][] grid) {
        int m = grid.length;
        if (m == 0) return false;
        int n = grid[0].length;
        if (n == 0) return false;

        long total = 0;
        long[] rowSums = new long[m];
        long[] colSums = new long[n];

        for (int i = 0; i < m; ++i) {
            for (int j = 0; j < n; ++j) {
                rowSums[i] += grid[i][j];
                colSums[j] += grid[i][j];
                total += grid[i][j];
            }
        }

        if (total % 2 != 0) return false;
        long target = total / 2;

        // Check horizontal cuts
        long rowPrefix = 0;
        for (int i = 0; i < m; ++i) {
            rowPrefix += rowSums[i];
            if (rowPrefix == target && i != m - 1) {
                return true;
            }
        }

        // Check vertical cuts
        long colPrefix = 0;
        for (int j = 0; j < n; ++j) {
            colPrefix += colSums[j];
            if (colPrefix == target && j != n - 1) {
                return true;
            }
        }

        return false;
    }
}
