from fractions import Fraction

class Solution:
    def countGroups(self, position: list[int], speed: list[int], distance: int) -> int:
        groups = [(Fraction(p), v) for p, v in zip(position, speed)]
        while True:
            waits = []
            for (p, v), (q, w) in zip(groups, groups[1:]):
                if q - p <= distance:
                    waits.append(Fraction(0))
                elif v > w:
                    waits.append((q - p - distance) / (v - w))
            if not waits:
                return len(groups)
            t = min(waits)
            groups = [(p + v * t, v) for p, v in groups]
            groups = [g for i, g in enumerate(groups)
                      if i == len(groups) - 1 or groups[i + 1][0] - g[0] > distance]
