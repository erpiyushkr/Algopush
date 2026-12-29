void setZeroes(int** matrix, int matrixSize, int* matrixColSize) {
  int m = matrixSize;
  int n = matrixColSize[0];
  bool* copy = calloc(m * n, sizeof(bool));

  // Mark zeros in copy
  for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
      if (matrix[i][j] == 0) {
        for (int k = 0; k < n; k++) copy[i * n + k] = true;
        for (int k = 0; k < m; k++) copy[k * n + j] = true;
      }
    }
  }

  // Apply zeros
  for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
      if (copy[i * n + j]) matrix[i][j] = 0;
    }
  }
  free(copy);
}
