var setZeroes = function (matrix) {
  const m = matrix.length;
  const n = matrix[0].length;
  const copy = Array.from({ length: m }, () => new Array(n).fill(false));

  // Mark zeros in copy
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (matrix[i][j] === 0) {
        for (let k = 0; k < n; k++) copy[i][k] = true;
        for (let k = 0; k < m; k++) copy[k][j] = true;
      }
    }
  }

  // Apply zeros
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (copy[i][j]) matrix[i][j] = 0;
    }
  }
};
