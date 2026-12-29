class Solution {
public:
    vector<int> lastVisitedCell(vector<vector<char>>& grid) {
        int m = grid.size(), n = grid[0].size(), r = 0, c = 0;
        vector<vector<bool>> visited(m, vector<bool>(n, false));
        while (true) {
            visited[r][c] = true;
            char d = grid[r][c];
            int nr = r + (d == 'D') - (d == 'U');
            int nc = c + (d == 'R') - (d == 'L');
            bool inside = nr >= 0 && nr < m && nc >= 0 && nc < n;
            if (!inside || visited[nr][nc]) return {r, c};
            r = nr;
            c = nc;
        }
    }
};
