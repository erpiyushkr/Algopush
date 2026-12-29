class Solution {
    public int minStepsToTarget(int[][] grid, int[] target) {
        int m = grid.length, n = grid[0].length;
        int[] dr = {-1, 0, 1, 0}, dc = {0, 1, 0, -1};      // up, right, down, left
        int[][] dist = new int[m][n];
        Queue<int[]> q = new ArrayDeque<>();

        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                for (int d = 0; d < 4; d++) {
                    int x = r + dr[d], y = c + dc[d];
                    boolean outside = x < 0 || x >= m || y < 0 || y >= n;
                    if (outside && (grid[r][c] >> d & 1) == 1 && dist[r][c] == 0) {
                        dist[r][c] = 1;
                        q.add(new int[]{r, c});
                    }
                }
            }
        }

        while (!q.isEmpty()) {
            int[] cell = q.poll();
            int r = cell[0], c = cell[1];
            for (int d = 0; d < 4; d++) {
                int x = r + dr[d], y = c + dc[d];
                if ((grid[r][c] >> d & 1) == 0) continue;
                if (x < 0 || x >= m || y < 0 || y >= n || dist[x][y] != 0) continue;
                dist[x][y] = dist[r][c] + 1;
                q.add(new int[]{x, y});
            }
        }

        int answer = dist[target[0]][target[1]];
        return answer == 0 ? -1 : answer;
    }
}
