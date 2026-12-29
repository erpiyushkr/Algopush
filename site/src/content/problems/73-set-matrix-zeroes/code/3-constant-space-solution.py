class Solution:
  def setZeroes(self, matrix: List[List[int]]) -> None:
    m, n = len(matrix), len(matrix[0])
    first_row = False

    # Markers
    for i in range(m):
      for j in range(n):
        if matrix[i][j] == 0:
          matrix[0][j] = 0
          if i == 0:
            first_row = True
          else:
            matrix[i][0] = 0

    # Process inner matrix
    for i in range(1, m):
      for j in range(1, n):
        if matrix[i][0] == 0 or matrix[0][j] == 0:
          matrix[i][j] = 0

    # Handle first column
    if matrix[0][0] == 0:
      for i in range(m):
        matrix[i][0] = 0

    # Handle first row
    if first_row:
      for j in range(n):
        matrix[0][j] = 0
