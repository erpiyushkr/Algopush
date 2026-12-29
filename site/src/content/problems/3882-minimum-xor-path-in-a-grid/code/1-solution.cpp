class Solution {
public:
    int minCost(vector<vector<int>>& grid) {
        int m = grid.size(), n = grid[0].size();
        // reach[j][v]: some path to the current cell in column j has XOR v
        vector<bitset<1024>> reach(n);
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                bitset<1024> before = reach[j];            // from above
                if (j > 0) before |= reach[j - 1];         // from the left
                if (i == 0 && j == 0) before[0] = true;    // start
                bitset<1024> now;
                for (int v = 0; v < 1024; v++) {
                    if (before[v]) now[v ^ grid[i][j]] = true;
                }
                reach[j] = now;
            }
        }
        int answer = 0;
        while (!reach[n - 1][answer]) answer++;
        return answer;
    }
};
