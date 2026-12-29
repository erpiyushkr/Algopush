class Solution:
  def setZeroes(self, matrix: List[List[int]]) -> None:
    m, n = len(matrix), len(matrix[0])
    copy = [[False] * n for _ in range(m)]

    # Mark zeros
    for i in range(m):
      for j in range(n):
        if matrix[i][j] == 0:
          for k in range(n): copy[i][k] = True
          for k in range(m): copy[k][j] = True

    # Apply zeros
    for i in range(m):
      for j in range(n):
        if copy[i][j]:
          matrix[i][j] = 0
