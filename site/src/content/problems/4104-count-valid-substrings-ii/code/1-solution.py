class Solution:
    def countValidSubstrings(self, s: str) -> int:
        total = a = ab = abc = 0        # latest start of each piece, 0 = not found
        for i, c in enumerate(s, 1):
            if c == "a":
                a = i
            elif c == "b":
                ab = a
            else:
                abc = ab
            total += i - abc            # starts after abc are valid
        return total
