class Solution:
    def minRotations(self, s: str) -> int:
        def turn(at: int, goal: int, step: int) -> int:
            count = 0
            while at != goal:
                at = (at + step) % 10
                count += 1
            return count

        total = at = 0
        for digit in map(int, s):
            total += min(turn(at, digit, 1), turn(at, digit, -1))
            at = digit
        return total
