class Solution {
public:
    vector<vector<int>> colorGrid(int n, int m, vector<vector<int>>& sources) {
        vector<vector<int>> grid(n, vector<int>(m));
        sort(sources.begin(), sources.end(),
             [](auto& a, auto& b) { return a[2] > b[2]; });
        queue<pair<int, int>> q;
        for (auto& s : sources) {
            grid[s[0]][s[1]] = s[2];
            q.push({s[0], s[1]});
        }
        int step[] = {0, 1, 0, -1, 0};
        while (!q.empty()) {
            auto [r, c] = q.front();
            q.pop();
            for (int d = 0; d < 4; d++) {
                int x = r + step[d], y = c + step[d + 1];
                if (x < 0 || y < 0 || x >= n || y >= m || grid[x][y]) continue;
                grid[x][y] = grid[r][c];
                q.push({x, y});
            }
        }
        return grid;
    }
};
