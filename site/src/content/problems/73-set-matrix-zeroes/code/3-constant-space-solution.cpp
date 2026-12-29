class Solution {
public:
  void setZeroes(vector<vector<int>>& matrix) {
    int m = matrix.size(), n = matrix[0].size();
    bool firstRow = false;

    // Markers
    for(int i = 0; i < m; i++) {
      for(int j = 0; j < n; j++) {
        if(matrix[i][j] == 0) {
          matrix[0][j] = 0;
          if(i == 0) firstRow = true;
          else matrix[i][0] = 0;
        }
      }
    }

    // Process inner matrix
    for(int i = 1; i < m; i++) {
      for(int j = 1; j < n; j++) {
        if(matrix[i][0] == 0 || matrix[0][j] == 0) {
          matrix[i][j] = 0;
        }
      }
    }

    // Handle first column
    if(matrix[0][0] == 0) {
      for(int i = 0; i < m; i++) matrix[i][0] = 0;
    }

    // Handle first row
    if(firstRow) {
      for(int j = 0; j < n; j++) matrix[0][j] = 0;
    }
  }
};
