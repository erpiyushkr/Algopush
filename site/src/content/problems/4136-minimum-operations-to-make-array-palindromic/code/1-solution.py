class Solution:
    def minOperations(self, nums: list[int]) -> int:
        parent = {x: x for x in nums}

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]    # shorten the path
                x = parent[x]
            return x

        answer = 0
        for i in range(len(nums) // 2):
            a, b = find(nums[i]), find(nums[-1 - i])
            if a != b:
                parent[a] = b
                answer += 1
        return answer
