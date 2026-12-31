class Solution {
    static constexpr int FAR = 1e9;
    using Table = vector<vector<int>>;

    // one straight piece from every cell of `from`, in direction (dr, dc) and back
    Table sweep(const Table& grid, const Table& from, int dr, int dc) {
        int m = grid.size(), n = grid[0].size();
        Table to(m, vector<int>(n, FAR)), run(m, vector<int>(n, FAR));
        for (int way = 0; way < 2; way++) {
            int s = way ? -1 : 1;
            for (int i = 0; i < m * n; i++) {
                int at = way ? m * n - 1 - i : i, r = at / n, c = at % n;
                int pr = r - s * dr, pc = c - s * dc;     // the cell before
                run[r][c] = FAR;
                if (pr < 0 || pc < 0 || pr >= m || pc >= n) continue;
                run[r][c] = min(FAR, min(run[pr][pc], from[pr][pc]) + grid[r][c]);
                to[r][c] = min(to[r][c], run[r][c]);
            }
        }
        return to;
    }

public:
    int minCost(vector<vector<int>>& grid, int k) {
        int m = grid.size(), n = grid[0].size();
        if (m == 1 && n == 1) return grid[0][0];
        Table H(m, vector<int>(n, FAR));
        H[0][0] = grid[0][0];
        Table V = H;
        int best = FAR;
        for (int turns = 0; turns <= k; turns++) {
            Table newH = sweep(grid, V, 0, 1);
            V = sweep(grid, H, 1, 0);
            H = newH;
            best = min({best, H[m - 1][n - 1], V[m - 1][n - 1]});
        }
        return best == FAR ? -1 : best;
    }
};
