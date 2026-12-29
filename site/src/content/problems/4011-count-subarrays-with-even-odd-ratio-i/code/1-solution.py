from bisect import bisect_left, insort

class Solution:
    def countRatioSubarrays(self, nums: list[int], a: int, b: int) -> int:
        answer, balance = 0, 0
        seen = [0]                               # sorted prefix balances
        for x in nums:
            balance += b if x % 2 == 0 else -a
            # valid left ends have a prefix balance >= the current one
            answer += len(seen) - bisect_left(seen, balance)
            insort(seen, balance)
        return answer
