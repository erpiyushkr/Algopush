class Solution:
    def shadowPairs(self, nums: list[int]) -> int:
        stack = []                       # [value, number of copies]
        pairs = open_ = 0
        for x in nums:
            while stack and stack[-1][0] > x:
                open_ -= stack.pop()[1]
            if not stack or stack[-1][0] != x:
                stack.append([x, 0])
            pairs += open_ - stack[-1][1]
            stack[-1][1] += 1
            open_ += 1
        return pairs
