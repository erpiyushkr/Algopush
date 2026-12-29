class Solution:
    def weightedSum(self, parent: list[int], nums: list[int]) -> int:
        children = [[] for _ in parent]
        for i, p in enumerate(parent):
            if p >= 0:
                children[p].append(i)

        running = answer = 0
        level = [0]
        while level:
            running += sum(nums[node] for node in level)
            answer += running               # all nodes seen so far count again
            level = [c for node in level for c in children[node]]
        return answer
