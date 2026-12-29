class Solution {
public:
    int countIslands(vector<vector<int>>& grid, int k) {
        int m = grid.size(), n = grid[0].size();
        vector<vector<bool>> visited(m, vector<bool>(n, false));
        int count = 0;
        vector<pair<int,int>> directions = {{1,0},{-1,0},{0,1},{0,-1}};

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (!visited[i][j] && grid[i][j] > 0) {
                    long islandSum = 0;
                    stack<pair<int,int>> st;
                    st.push({i, j});
                    visited[i][j] = true;

                    while (!st.empty()) {
                        auto [r, c] = st.top();
                        st.pop();
                        islandSum += grid[r][c];

                        for (auto [dr, dc] : directions) {
                            int nr = r + dr, nc = c + dc;
                            if (nr >= 0 && nr < m && nc >= 0 && nc < n && !visited[nr][nc] && grid[nr][nc] > 0) {
                                visited[nr][nc] = true;
                                st.push({nr, nc});
                            }
                        }
                    }
                    if (islandSum % k == 0) count++;
                }
            }
        }
        return count;
    }
};
