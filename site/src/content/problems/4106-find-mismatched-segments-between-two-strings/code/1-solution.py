class Solution:
    def findMismatchedSegments(self, s1: str, s2: str) -> list[list[str]]:
        n, i = len(s1), 0
        result = []
        while i < n:
            if s1[i] == s2[i]:
                i += 1
                continue
            j = i
            while j < n and s1[j] != s2[j]:
                j += 1
            result.append([s1[i:j], s2[i:j]])
            i = j
        return result
