class Solution:
    def minOperations(self, s: str) -> int:
        level, seen, steps = {s}, {s}, 0
        while not any(x == x[::-1] for x in level):
            after = set()
            for x in level:
                after.add(x[1:] + x[0])
                for i, c in enumerate(x):
                    after.add(x[:i] + chr((ord(c) - 96) % 26 + 97) + x[i + 1:])
            level = after - seen
            seen |= after
            steps += 1
        return steps
