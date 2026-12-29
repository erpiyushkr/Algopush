class Solution:
    def lastVisitedCell(self, grid: list[list[str]]) -> list[int]:
        step = {'U': -1, 'D': 1, 'L': -1j, 'R': 1j}
        cells = {complex(r, c): d for r, row in enumerate(grid) for c, d in enumerate(row)}
        route = [0j]
        while True:
            after = route[-1] + step[cells[route[-1]]]
            if after not in cells or after in route:
                return [int(route[-1].real), int(route[-1].imag)]
            route.append(after)
