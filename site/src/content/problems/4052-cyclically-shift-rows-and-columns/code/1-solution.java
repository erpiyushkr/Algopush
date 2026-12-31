class Solution {
    public int[][] cyclicShift(int n, int[][] grid, int[] rowShift, int[] colShift) {
        int[][] result = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                int r = (i + colShift[j]) % n;   // row before the column shift
                int c = (j + rowShift[r]) % n;   // column before the row shift
                result[i][j] = grid[r][c];
            }
        }
        return result;
    }
}
