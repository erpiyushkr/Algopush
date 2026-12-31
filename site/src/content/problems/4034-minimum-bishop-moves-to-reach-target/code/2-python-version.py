from collections import deque

class Solution:
    def minBishopMoves(self, source: list[int], target: list[int]) -> int:
        moves = {tuple(source): 0}
        queue = deque(moves)
        while queue:
            r, c = queue.popleft()
            for dr, dc in (1, 1), (1, -1), (-1, 1), (-1, -1):
                y, x = r + dr, c + dc
                while 1 <= y <= 8 and 1 <= x <= 8:
                    if (y, x) not in moves:
                        moves[y, x] = moves[r, c] + 1
                        queue.append((y, x))
                    y, x = y + dr, x + dc
        return moves.get(tuple(target), -1)
