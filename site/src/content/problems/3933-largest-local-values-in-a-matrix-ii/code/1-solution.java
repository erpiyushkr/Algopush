class Solution {
    public int countLocalMaximums(int[][] matrix) {
        int m = matrix.length, n = matrix[0].length, count = 0;
        List<List<int[]>> cells = new ArrayList<>();
        for (int v = 0; v <= 200; v++) cells.add(new ArrayList<>());
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++) cells.get(matrix[r][c]).add(new int[]{r, c});

        int[][] P = new int[m + 1][n + 1];
        for (int x = 1; x <= 200; x++) {
            if (cells.get(x).isEmpty()) continue;
            for (int r = 0; r < m; r++)          // number of cells above x
                for (int c = 0; c < n; c++)
                    P[r + 1][c + 1] = P[r][c + 1] + P[r + 1][c] - P[r][c]
                                      + (matrix[r][c] > x ? 1 : 0);
            for (int[] cell : cells.get(x)) {
                int r = cell[0], c = cell[1];
                int top = Math.max(0, r - x), bottom = Math.min(m, r + x + 1);
                int left = Math.max(0, c - x), right = Math.min(n, c + x + 1);
                int greater = P[bottom][right] - P[top][right]
                              - P[bottom][left] + P[top][left];
                for (int i : new int[]{r - x, r + x})
                    for (int j : new int[]{c - x, c + x})
                        if (i >= 0 && i < m && j >= 0 && j < n && matrix[i][j] > x)
                            greater--;
                if (greater == 0) count++;
            }
        }
        return count;
    }
}
