from string import ascii_lowercase, ascii_uppercase, digits

class Solution:
    def passwordStrength(self, password: str) -> int:
        groups = [(ascii_lowercase, 1), (ascii_uppercase, 2), (digits, 3), ("!@#$", 5)]
        return sum(points for group, points in groups for c in group if c in password)
