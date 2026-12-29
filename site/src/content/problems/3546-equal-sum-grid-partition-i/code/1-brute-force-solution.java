class Solution {
    public boolean canPartitionGrid(int[][] grid) {
        long total = 0;
        int m = grid.length, n = grid[0].length;

        for (int[] row : grid)
            for (int num : row)
                total += num;

        if (total % 2 != 0) return false;
        long target = total / 2;

        // Check horizontal cuts
        if (m > 1) {
            long upperSum = 0;
            for (int i = 0; i < m-1; ++i) {
                for (int num : grid[i])
                    upperSum += num;
                if (upperSum == target) return true;
            }
        }

        // Check vertical cuts
        if (n > 1) {
            long leftSum = 0;
            for (int j = 0; j < n-1; ++j) {
                for (int i = 0; i < m; ++i)
                    leftSum += grid[i][j];
                if (leftSum == target) return true;
            }
        }

        return false;
    }
}
