class Solution {
    public int[][] colorGrid(int n, int m, int[][] sources) {
        int[][] grid = new int[n][m];
        Arrays.sort(sources, (a, b) -> b[2] - a[2]);
        Queue<int[]> queue = new ArrayDeque<>();
        for (int[] s : sources) {
            grid[s[0]][s[1]] = s[2];
            queue.add(s);
        }
        int[] step = {0, 1, 0, -1, 0};
        while (!queue.isEmpty()) {
            int[] cell = queue.poll();
            for (int d = 0; d < 4; d++) {
                int x = cell[0] + step[d], y = cell[1] + step[d + 1];
                if (x < 0 || y < 0 || x >= n || y >= m || grid[x][y] != 0) continue;
                grid[x][y] = grid[cell[0]][cell[1]];
                queue.add(new int[]{x, y});
            }
        }
        return grid;
    }
}
