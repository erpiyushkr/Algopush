class Solution:
    def nearestDrone(self, drones: list[list[int]], target: list[int]) -> int:
        tx, ty = target
        best, answer = float("inf"), -1
        for i, (x, y, reach) in enumerate(drones):
            dist = abs(x - tx) + abs(y - ty)
            if dist <= reach and dist < best:    # strictly closer
                best, answer = dist, i
        return answer
