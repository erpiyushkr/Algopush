class Solution:
    def largestString(self, nums: list[int]) -> list[str]:
        def best(x: int) -> str:
            seen, todo = {"a" * x}, ["a" * x]
            while todo:
                s = todo.pop()
                for i in range(len(s) - 1):
                    if s[i] == s[i + 1] != "z":
                        t = s[:i] + chr(ord(s[i]) + 1) + s[i + 2:]
                        if t not in seen:
                            seen.add(t)
                            todo.append(t)
            return max(seen)

        return [best(x) for x in nums]
