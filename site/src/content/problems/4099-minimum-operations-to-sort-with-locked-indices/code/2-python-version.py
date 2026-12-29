from collections import deque

class Solution:
    def minOperations(self, nums: list[int], locked: list[int], k: int) -> int:
        n = len(nums)
        goal = tuple(sorted(nums))
        first = (tuple(nums), tuple(locked), k)
        queue, seen = deque([(first, 0)]), {first}
        while queue:
            (a, lock, left), steps = queue.popleft()
            if a == goal:
                return steps
            nxt = []
            for i in range(n):
                if lock[i] and left:
                    nxt.append((a, lock[:i] + (0,) + lock[i + 1:], left - 1))
                if i + 1 < n and not lock[i] and not lock[i + 1]:
                    nxt.append((a[:i] + (a[i + 1], a[i]) + a[i + 2:], lock, left))
            for state in nxt:
                if state not in seen:
                    seen.add(state)
                    queue.append((state, steps + 1))
        return -1
