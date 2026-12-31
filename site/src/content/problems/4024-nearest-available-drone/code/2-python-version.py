class Solution:
    def nearestDrone(self, drones: list[list[int]], target: list[int]) -> int:
        tx, ty = target
        pairs = [(abs(x - tx) + abs(y - ty), i) for i, (x, y, reach) in enumerate(drones)
                 if abs(x - tx) + abs(y - ty) <= reach]
        return min(pairs)[1] if pairs else -1
