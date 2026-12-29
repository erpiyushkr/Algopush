class Solution {
    public int[][] specialGrid(int N) {
        int size = (int) Math.pow(2, N);
        int[][] grid = new int[size][size];

        for(int i = 0; i < size; ++i) {
            for(int j = 0; j < size; ++j) {
                int val = 0;
                for(int k = N-1; k >= 0; --k) {
                    int mask = 1 << k;
                    int x = (i & mask) != 0 ? 1 : 0;
                    int y = (j & mask) != 0 ? 1 : 0;
                    val = (val << 2) | (y == 1 ? x : 3 - x);
                }
                grid[i][j] = val;
            }
        }
        return grid;
    }
}
