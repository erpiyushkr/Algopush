import re
from collections import Counter

class Solution:
    def countWordOccurrences(self, chunks: list[str], queries: list[str]) -> list[int]:
        text = "".join(chunks)
        count = Counter(m.group() for m in re.finditer(r"[a-z]+(-[a-z]+)*", text))
        return [count[q] for q in queries]
