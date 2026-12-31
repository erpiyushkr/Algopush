class Solution {
    public int maxScore(int[][] grid) {
        int m = grid.length, n = grid[0].length, best = Integer.MIN_VALUE;
        int[] down = new int[n];
        for (int r = 0; r < m; r++) {
            int run = 0;
            for (int c = 0; c < n; c++) {
                int x = grid[r][c];
                if (c > 0) best = Math.max(best, run + x);       // two or more in the row
                if (r > 0) best = Math.max(best, down[c] + x);   // two or more in the column
                if (r > 0 && c > 0 && r < m - 1 && c < n - 1) best = Math.max(best, x);
                run = Math.max(run, 0) + x;
                down[c] = Math.max(down[c], 0) + x;
            }
        }
        return best;
    }
}
