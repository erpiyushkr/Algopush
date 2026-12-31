class Solution {
public:
    vector<string> createGrid(int m, int n) {
        vector<string> grid(m, string(n - 1, '#') + '.');   // free last column
        grid[0] = string(n, '.');                           // free first row
        return grid;
    }
};
