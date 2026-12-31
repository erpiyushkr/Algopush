class Solution:
    def sortVowels(self, s: str) -> str:
        found = [c for c in s if c in "aeiou"]
        key = {c: (-found.count(c), found.index(c)) for c in set(found)}
        found.sort(key=key.get)
        result = list(s)
        for i in range(len(s) - 1, -1, -1):
            if s[i] in "aeiou":
                result[i] = found.pop()
        return "".join(result)
