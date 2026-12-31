class Solution:
    def passwordStrength(self, password: str) -> int:
        points = 0
        for c in set(password):
            if c.islower():
                points += 1
            elif c.isupper():
                points += 2
            elif c.isdigit():
                points += 3
            else:
                points += 5
        return points
