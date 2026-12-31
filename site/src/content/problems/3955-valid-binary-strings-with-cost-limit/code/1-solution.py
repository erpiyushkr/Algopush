class Solution:
    def generateValidStrings(self, n: int, k: int) -> list[str]:
        result = []

        def build(text: str, budget: int) -> None:
            i = len(text)
            if i == n:
                result.append(text)
                return
            build(text + "0", budget)
            if i <= budget and not text.endswith("1"):
                build(text + "1", budget - i)

        build("", k)
        return result
