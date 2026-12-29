class Solution {
    public int minCost(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        // reach[j][v]: some path to the current cell in column j has XOR v
        boolean[][] reach = new boolean[n][1024];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                boolean[] now = new boolean[1024];
                for (int v = 0; v < 1024; v++) {
                    boolean before = reach[j][v] || (j > 0 && reach[j - 1][v])
                                  || (i == 0 && j == 0 && v == 0);
                    if (before) now[v ^ grid[i][j]] = true;
                }
                reach[j] = now;
            }
        }
        int answer = 0;
        while (!reach[n - 1][answer]) answer++;
        return answer;
    }
}
