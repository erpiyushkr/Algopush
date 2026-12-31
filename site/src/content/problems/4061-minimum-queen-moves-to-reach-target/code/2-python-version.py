class Solution:
    def minQueenMoves(self, source: list[int], target: list[int]) -> int:
        level, seen, moves = {tuple(source)}, {tuple(source)}, 0
        while tuple(target) not in level:
            following = set()
            for r, c in level:
                for dr in (-1, 0, 1):
                    for dc in (-1, 0, 1):
                        for far in range(1, 8):
                            square = (r + dr * far, c + dc * far)
                            if min(square) >= 1 and max(square) <= 8:
                                following.add(square)
            level = following - seen
            seen |= level
            moves += 1
        return moves
