class Solution {
    public int[][] specialGrid(int N) {
        int size = (int) Math.pow(2, N);
        int[][] grid = new int[size][size];
        fill(grid, 0, 0, size, 0);
        return grid;
    }

    private void fill(int[][] grid, int x, int y, int size, int start) {
        if(size == 1) {
            grid[x][y] = start;
            return;
        }

        int half = size / 2;
        int quarter = (size * size) / 4;

        fill(grid, x, y + half, half, start);              // Top-right
        fill(grid, x + half, y + half, half, start + quarter); // Bottom-right
        fill(grid, x + half, y, half, start + 2*quarter);    // Bottom-left
        fill(grid, x, y, half, start + 3*quarter);          // Top-left
    }
}
