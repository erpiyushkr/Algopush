class Solution:
    def maxRatings(self, units: list[list[int]]) -> int:
        seen = set()

        def best(devices: tuple, used: int) -> int:
            if (devices, used) in seen:
                return 0
            seen.add((devices, used))
            result = sum(min(d, default=0) for d in devices)
            for i, source in enumerate(devices):
                if used >> i & 1:
                    continue
                for j in range(len(devices)):
                    for p, x in enumerate(source):
                        if i != j:
                            after = list(devices)
                            after[i] = source[:p] + source[p + 1:]
                            after[j] = tuple(sorted(devices[j] + (x,)))
                            result = max(result, best(tuple(after), used | 1 << i))
            return result

        return best(tuple(tuple(sorted(d)) for d in units), 0)
