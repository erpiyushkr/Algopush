class Solution {
public:
    bool canPartitionGrid(vector<vector<int>>& grid) {
        int total = 0;
        for(auto& row : grid) {
            for(int num : row) {
                total += num;
            }
        }

        if(total % 2 != 0) return false;
        int target = total / 2;

        int rowSum = 0;
        for(int i = 0; i < grid.size(); ++i) {
            for(int num : grid[i]) {
                rowSum += num;
            }
            if(rowSum == target && i != grid.size()-1) {
                return true;
            }
        }

        int n = grid[0].size();
        vector<int> colSums(n, 0);
        for(int j = 0; j < n; ++j) {
            for(int i = 0; i < grid.size(); ++i) {
                colSums[j] += grid[i][j];
            }
        }

        int colPrefix = 0;
        for(int j = 0; j < n; ++j) {
            colPrefix += colSums[j];
            if(colPrefix == target && j != n-1) {
                return true;
            }
        }

        return false;
    }
};
