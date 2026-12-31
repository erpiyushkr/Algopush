class Solution:
    def createGrid(self, m: int, n: int) -> list[str]:
        first = "." * n                       # free first row
        other = "#" * (n - 1) + "."           # free last column
        return [first] + [other] * (m - 1)
