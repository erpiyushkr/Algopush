class Solution:
    def canReach(self, start: list[int], target: list[int]) -> bool:
        jumps = [(1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2)]
        queue = [(start[0], start[1], 0)]    # the last entry: 0 even, 1 odd
        seen = set(queue)
        for x, y, odd in queue:
            for dx, dy in jumps:
                state = (x + dx, y + dy, 1 - odd)
                if 0 <= x + dx < 8 and 0 <= y + dy < 8 and state not in seen:
                    seen.add(state)
                    queue.append(state)
        return (target[0], target[1], 0) in seen
