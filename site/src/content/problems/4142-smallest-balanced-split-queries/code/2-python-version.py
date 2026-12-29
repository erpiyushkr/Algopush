class Solution:
    def balancedSplits(self, s: str, queries: list[str]) -> list[int]:
        answer = []
        for low, high in queries:
            keep = [c if low <= c <= high else '' for c in s]
            for i in range(len(s) - 1):
                left = set(keep[:i + 1]) - {''}
                right = set(keep[i + 1:]) - {''}
                if len(left) == len(right):
                    answer.append(i)
                    break
            else:
                answer.append(-1)
        return answer
