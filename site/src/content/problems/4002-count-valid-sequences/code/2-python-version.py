from math import prod

class Solution:
    def countValidSequences(self, n: int, k: int) -> int:
        def build(total: int, parts: int):
            if parts == 1:
                yield [total]
                return
            for first in range(1, total - parts + 2):
                for rest in build(total - first, parts - 1):
                    yield [first] + rest

        return sum(prod(seq) % 2 == 0 for seq in build(n, k)) % (10**9 + 7)
