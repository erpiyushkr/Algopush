class Solution {
public:
    vector<vector<int>> specialGrid(int N) {
        int size = pow(2, N);
        vector<vector<int>> grid(size, vector<int>(size));

        for(int i = 0; i < size; ++i) {
            for(int j = 0; j < size; ++j) {
                int val = 0;
                for(int k = N-1; k >= 0; --k) {
                    int mask = 1 << k;
                    int x = (i & mask) ? 1 : 0;
                    int y = (j & mask) ? 1 : 0;
                    val = (val << 2) | (y ? x : 3 - x);
                }
                grid[i][j] = val;
            }
        }
        return grid;
    }
};
