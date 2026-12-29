var setZeroes = function (matrix) {
  const m = matrix.length, n = matrix[0].length;
  const rows = new Array(m).fill(false);
  const cols = new Array(n).fill(false);

  // Mark rows and columns
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (matrix[i][j] === 0) {
        rows[i] = true;
        cols[j] = true;
      }
    }
  }

  // Set zeros
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (rows[i] || cols[j]) {
        matrix[i][j] = 0;
      }
    }
  }
};
