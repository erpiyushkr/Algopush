class Solution:
    def countKthRoots(self, l: int, r: int, k: int) -> int:
        answer = 0
        for y in range(l, r + 1):
            if any(x ** k == y for x in range(y + 1)):
                answer += 1
        return answer
