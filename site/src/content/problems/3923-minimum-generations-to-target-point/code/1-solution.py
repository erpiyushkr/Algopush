class Solution:
    def minGenerations(self, points: list[list[int]], target: list[int]) -> int:
        goal = tuple(target)
        fresh = {tuple(p) for p in points}
        known = set(fresh)
        round_ = 0
        while goal not in known:
            middles = {((a + x) // 2, (b + y) // 2, (c + z) // 2)
                       for a, b, c in fresh for x, y, z in known}
            fresh = middles - known
            if not fresh:                        # nothing new
                return -1
            known |= fresh
            round_ += 1
        return round_
