class Solution {
public:
    vector<vector<int>> specialGrid(int N) {
        int size = pow(2, N);
        vector<vector<int>> grid(size, vector<int>(size));
        fill(grid, 0, 0, size, 0);
        return grid;
    }

    void fill(vector<vector<int>>& grid, int x, int y, int size, int start) {
        if(size == 1) {
            grid[x][y] = start;
            return;
        }

        int half = size / 2;
        int quarter = (size * size) / 4;

        // Fill quadrants in TR → BR → BL → TL order
        fill(grid, x, y + half, half, start);                // Top-right
        fill(grid, x + half, y + half, half, start + quarter);   // Bottom-right
        fill(grid, x + half, y, half, start + 2*quarter);  // Bottom-left
        fill(grid, x, y, half, start + 3*quarter);          // Top-left
    }
};
