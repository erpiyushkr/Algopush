class Solution:
    def minOperations(self, s1: str, s2: str) -> int:
        steps, queue = {s1: 0}, [s1]
        for s in queue:
            for i in range(len(s)):
                if s[i] == "0":
                    t = s[:i] + "1" + s[i + 1:]
                elif s[i:i + 2] == "11":
                    t = s[:i] + "00" + s[i + 2:]
                else:
                    continue
                if t not in steps:
                    steps[t] = steps[s] + 1
                    queue.append(t)
        return steps.get(s2, -1)
