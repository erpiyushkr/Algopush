class Solution {
public:
    int minStepsToTarget(vector<vector<int>>& grid, vector<int>& target) {
        int m = grid.size(), n = grid[0].size();
        int dr[4] = {-1, 0, 1, 0}, dc[4] = {0, 1, 0, -1};  // up, right, down, left
        vector<vector<int>> dist(m, vector<int>(n, 0));
        queue<pair<int, int>> q;

        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                for (int d = 0; d < 4; d++) {
                    int x = r + dr[d], y = c + dc[d];
                    bool outside = x < 0 || x >= m || y < 0 || y >= n;
                    if (outside && (grid[r][c] >> d & 1) && dist[r][c] == 0) {
                        dist[r][c] = 1;
                        q.push({r, c});
                    }
                }
            }
        }

        while (!q.empty()) {
            auto [r, c] = q.front();
            q.pop();
            for (int d = 0; d < 4; d++) {
                int x = r + dr[d], y = c + dc[d];
                if (!(grid[r][c] >> d & 1)) continue;
                if (x < 0 || x >= m || y < 0 || y >= n || dist[x][y]) continue;
                dist[x][y] = dist[r][c] + 1;
                q.push({x, y});
            }
        }

        int answer = dist[target[0]][target[1]];
        return answer == 0 ? -1 : answer;
    }
};
