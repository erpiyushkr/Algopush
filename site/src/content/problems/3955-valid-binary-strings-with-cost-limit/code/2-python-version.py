class Solution:
    def generateValidStrings(self, n: int, k: int) -> list[str]:
        result = []
        for x in range(2 ** n):
            text = format(x, f"0{n}b")
            cost = sum(i for i, c in enumerate(text) if c == "1")
            if "11" not in text and cost <= k:
                result.append(text)
        return result
