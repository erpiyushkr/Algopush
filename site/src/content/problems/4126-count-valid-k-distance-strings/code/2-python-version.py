class Solution:
    def countValidStrings(self, n: int, k: int) -> int:
        MOD = 10**9 + 7
        answer = 1
        for i in range(n):
            choices = 26 if i < k else 25
            answer = answer * choices % MOD
        return answer
