class Solution {
    private static final int FAR = 1_000_000_000;

    public int minCost(int[][] grid, int k) {
        int m = grid.length, n = grid[0].length;
        if (m == 1 && n == 1) return grid[0][0];
        int[][] H = new int[m][n], V = new int[m][n];
        for (int[] row : H) Arrays.fill(row, FAR);
        for (int[] row : V) Arrays.fill(row, FAR);
        H[0][0] = V[0][0] = grid[0][0];
        int best = FAR;
        for (int turns = 0; turns <= k; turns++) {
            int[][] newH = sweep(grid, V, 0, 1);
            V = sweep(grid, H, 1, 0);
            H = newH;
            best = Math.min(best, Math.min(H[m - 1][n - 1], V[m - 1][n - 1]));
        }
        return best == FAR ? -1 : best;
    }

    // one straight piece from every cell of `from`, in direction (dr, dc) and back
    private int[][] sweep(int[][] grid, int[][] from, int dr, int dc) {
        int m = grid.length, n = grid[0].length;
        int[][] to = new int[m][n], run = new int[m][n];
        for (int[] row : to) Arrays.fill(row, FAR);
        for (int s = 1; s >= -1; s -= 2) {
            for (int i = 0; i < m * n; i++) {
                int at = s == 1 ? i : m * n - 1 - i, r = at / n, c = at % n;
                int pr = r - s * dr, pc = c - s * dc;     // the cell before
                run[r][c] = FAR;
                if (pr < 0 || pc < 0 || pr >= m || pc >= n) continue;
                run[r][c] = Math.min(FAR, Math.min(run[pr][pc], from[pr][pc]) + grid[r][c]);
                to[r][c] = Math.min(to[r][c], run[r][c]);
            }
        }
        return to;
    }
}
