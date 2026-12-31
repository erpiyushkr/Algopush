from collections import Counter

class Solution:
    def countWordOccurrences(self, chunks: list[str], queries: list[str]) -> list[int]:
        s = " " + "".join(chunks) + " "      # a separator at both ends
        count, word = Counter(), []
        for i in range(1, len(s)):
            joins = s[i] == "-" and s[i - 1].isalpha() and s[i + 1].isalpha()
            if s[i].isalpha() or joins:
                word.append(s[i])
            elif word:
                count["".join(word)] += 1
                word = []
        return [count[q] for q in queries]
