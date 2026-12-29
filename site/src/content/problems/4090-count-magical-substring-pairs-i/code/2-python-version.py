class Solution:
    def countMagicalPairs(self, s: str) -> int:
        n, answer = len(s), 0
        for i in range(n):
            for j in range(i, n - 1):
                left = len(set(s[i:j + 1]))
                for k in range(j + 1, n):
                    if len(set(s[j + 1:k + 1])) == left:
                        answer += 1
        return answer
