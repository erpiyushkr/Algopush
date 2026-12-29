from itertools import combinations, permutations

class Solution:
    def maximizeSum(self, nums: list[int], k: int) -> int:
        best_form = [max(int("".join(p)) for p in permutations(str(x))) for x in nums]
        answer = 0
        for chosen in combinations(range(len(nums)), k):
            total = sum(best_form[i] if i in chosen else x for i, x in enumerate(nums))
            answer = max(answer, total)
        return answer
