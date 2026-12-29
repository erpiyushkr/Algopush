class Solution:
    def countStaircase(self, nums: list[int]) -> int:
        n, answer = len(nums), 0
        for l in range(n):
            rank, count, good = {}, {}, 0
            for r in range(l, n):
                x = nums[r]
                if x not in rank:
                    rank[x] = len(rank) + 1
                    count[x] = 0
                if count[x] == rank[x]:
                    good -= 1
                count[x] += 1
                if count[x] == rank[x]:
                    good += 1
                if good == len(rank):
                    answer += 1
        return answer
