class Solution {
public:
    int countLocalMaximums(vector<vector<int>>& matrix) {
        int m = matrix.size(), n = matrix[0].size(), count = 0;
        vector<vector<pair<int, int>>> cells(201);
        for (int r = 0; r < m; r++)
            for (int c = 0; c < n; c++) cells[matrix[r][c]].push_back({r, c});

        vector<vector<int>> P(m + 1, vector<int>(n + 1));
        for (int x = 1; x <= 200; x++) {
            if (cells[x].empty()) continue;
            for (int r = 0; r < m; r++)          // number of cells above x
                for (int c = 0; c < n; c++)
                    P[r + 1][c + 1] = P[r][c + 1] + P[r + 1][c] - P[r][c]
                                      + (matrix[r][c] > x);
            for (auto [r, c] : cells[x]) {
                int top = max(0, r - x), bottom = min(m, r + x + 1);
                int left = max(0, c - x), right = min(n, c + x + 1);
                int greater = P[bottom][right] - P[top][right]
                              - P[bottom][left] + P[top][left];
                for (int i : {r - x, r + x})
                    for (int j : {c - x, c + x})
                        if (i >= 0 && i < m && j >= 0 && j < n)
                            greater -= matrix[i][j] > x;
                count += greater == 0;
            }
        }
        return count;
    }
};
