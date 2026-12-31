class Solution {
    public int maxArea(int[][] mat) {
        int m = mat.length, n = mat[0].length, K = Math.min(m, n), far = 1000;
        int[][] side = new int[m + 1][n + 1];
        // first row, last row, first column, last column for each side length
        int[][] edge = new int[K + 1][];
        for (int k = 0; k <= K; k++) edge[k] = new int[]{far, 0, far, 0};
        for (int r = 1; r <= m; r++)
            for (int c = 1; c <= n; c++) {
                if (mat[r - 1][c - 1] == 0) continue;
                int k = 1 + Math.min(side[r - 1][c - 1], Math.min(side[r - 1][c], side[r][c - 1]));
                side[r][c] = k;
                join(edge[k], new int[]{r, r, c, c});
            }
        int[] all = {far, 0, far, 0};
        for (int k = K; k > 0; k--) {
            join(all, edge[k]);
            if (all[1] - all[0] >= k || all[3] - all[2] >= k) return k * k;
        }
        return 0;
    }

    private void join(int[] a, int[] b) {
        a[0] = Math.min(a[0], b[0]);
        a[1] = Math.max(a[1], b[1]);
        a[2] = Math.min(a[2], b[2]);
        a[3] = Math.max(a[3], b[3]);
    }
}
