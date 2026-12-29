class Solution:
    def minOperations(self, nums: list[int]) -> int:
        links = {x: [] for x in nums}
        for a, b in zip(nums, reversed(nums)):
            links[a].append(b)

        groups, seen = 0, set()
        for start in links:
            if start in seen:
                continue
            groups += 1
            seen.add(start)
            stack = [start]
            while stack:
                for y in links[stack.pop()]:
                    if y not in seen:
                        seen.add(y)
                        stack.append(y)
        return len(links) - groups
