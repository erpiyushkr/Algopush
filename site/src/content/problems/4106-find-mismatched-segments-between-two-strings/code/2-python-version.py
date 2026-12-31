from itertools import groupby

class Solution:
    def findMismatchedSegments(self, s1: str, s2: str) -> list[list[str]]:
        result = []
        for differs, group in groupby(range(len(s1)), key=lambda i: s1[i] != s2[i]):
            if differs:
                where = list(group)
                result.append(["".join(s[i] for i in where) for s in (s1, s2)])
        return result
