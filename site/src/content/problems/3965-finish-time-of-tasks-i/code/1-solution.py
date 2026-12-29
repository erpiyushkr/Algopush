class Solution:
    def finishTime(self, n: int, edges: list[list[int]], baseTime: list[int]) -> int:
        children = [[] for _ in range(n)]
        for u, v in edges:
            children[u].append(v)

        order = [0]                              # parents before children
        for node in order:
            order.extend(children[node])

        finish = baseTime[:]
        for node in reversed(order):
            if children[node]:
                times = [finish[c] for c in children[node]]
                finish[node] += 2 * max(times) - min(times)
        return finish[0]
