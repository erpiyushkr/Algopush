class Solution:
    def minRange(self, a: int, b: int, c: int) -> int:
        limit = 4 * max(a, b, c)
        stack, seen = [(a, b, c)], {(a, b, c)}
        while stack:
            x, y, z = stack.pop()
            for t in ((y + z, y, z), (x, x + z, z), (x, y, x + y)):
                if max(t) <= limit and t not in seen:
                    seen.add(t)
                    stack.append(t)
        return min(max(t) - min(t) for t in seen)
