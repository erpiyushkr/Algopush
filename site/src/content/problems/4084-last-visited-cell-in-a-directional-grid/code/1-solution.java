class Solution {
    public int[] lastVisitedCell(char[][] grid) {
        int m = grid.length, n = grid[0].length, r = 0, c = 0;
        boolean[][] visited = new boolean[m][n];
        while (true) {
            visited[r][c] = true;
            int nr = r, nc = c;
            switch (grid[r][c]) {
                case 'U': nr--; break;
                case 'D': nr++; break;
                case 'L': nc--; break;
                default: nc++;
            }
            boolean inside = nr >= 0 && nr < m && nc >= 0 && nc < n;
            if (!inside || visited[nr][nc]) return new int[]{r, c};
            r = nr;
            c = nc;
        }
    }
}
