class Solution {
public:
  void setZeroes(vector<vector<int>>& matrix) {
    int m = matrix.size();
    int n = matrix[0].size();
    vector<vector<bool>> copy(m, vector<bool>(n, false));

    // Mark zeros in copy
    for(int i = 0; i < m; i++) {
      for(int j = 0; j < n; j++) {
        if(matrix[i][j] == 0) {
          for(int k = 0; k < n; k++) copy[i][k] = true;
          for(int k = 0; k < m; k++) copy[k][j] = true;
        }
      }
    }

    // Apply zeros
    for(int i = 0; i < m; i++) {
      for(int j = 0; j < n; j++) {
        if(copy[i][j]) matrix[i][j] = 0;
      }
    }
  }
};
