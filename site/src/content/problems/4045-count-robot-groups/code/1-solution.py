class Solution:
    def countGroups(self, position: list[int], speed: list[int], distance: int) -> int:
        groups, slowest = 1, speed[-1]
        for i in range(len(position) - 2, -1, -1):
            if position[i + 1] - position[i] <= distance:   # merged at time 0
                continue
            if speed[i] <= slowest:                         # never catches up
                groups += 1
                slowest = speed[i]
        return groups
