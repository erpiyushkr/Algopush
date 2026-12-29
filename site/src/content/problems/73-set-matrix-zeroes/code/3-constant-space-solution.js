var setZeroes = function (matrix) {
  const m = matrix.length, n = matrix[0].length;
  let firstRow = false;

  // Markers
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (matrix[i][j] === 0) {
        matrix[0][j] = 0;
        if (i === 0) firstRow = true;
        else matrix[i][0] = 0;
      }
    }
  }

  // Process inner matrix
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][0] === 0 || matrix[0][j] === 0) {
        matrix[i][j] = 0;
      }
    }
  }

  // Handle first column
  if (matrix[0][0] === 0) {
    for (let i = 0; i < m; i++) matrix[i][0] = 0;
  }

  // Handle first row
  if (firstRow) {
    for (let j = 0; j < n; j++) matrix[0][j] = 0;
  }
};
