class Solution {
  public void setZeroes(int[][] matrix) {
    int m = matrix.length;
    int n = matrix[0].length;
    boolean[][] copy = new boolean[m][n];

    // Mark zeros in copy
    for(int i = 0; i < m; i++) {
      for(int j = 0; j < n; j++) {
        if(matrix[i][j] == 0) {
          Arrays.fill(copy[i], true);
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
}
