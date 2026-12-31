class Solution:
    def cyclicShift(self, n: int, grid: list[list[int]], rowShift: list[int], colShift: list[int]) -> list[list[int]]:
        def shift(rows: list, by: list[int]) -> list:
            return [list(row[k:]) + list(row[:k]) for row, k in zip(rows, by)]

        columns = list(zip(*shift(grid, rowShift)))
        return [list(row) for row in zip(*shift(columns, colShift))]
