class Solution:
    def specialGrid(self, N: int) -> List[List[int]]:
        size = 2 ** N
        grid = [[0] * size for _ in range(size)]

        for i in range(size):
            for j in range(size):
                val = 0
                for k in range(N-1, -1, -1):
                    mask = 1 << k
                    x = (i & mask) != 0
                    y = (j & mask) != 0
                    val = (val << 2) | (x if y else 3 - x)
                grid[i][j] = val
        return grid
