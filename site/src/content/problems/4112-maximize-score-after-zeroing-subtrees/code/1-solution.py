class Solution:
    def maxScore(self, parent: list[int], op: list[int], score: list[int]) -> int:
        n = len(parent)
        children = [[] for _ in range(n)]
        for i in range(1, n):
            children[parent[i]].append(i)

        order = [0]
        for node in order:                   # the list grows while we read it
            order.extend(children[node])

        best = score[:]
        for node in reversed(order):
            if not children[node]:
                continue
            values = [best[c] for c in children[node]]
            best[node] += sum(values)
            smallest = min(values)
            if op[node] == 1 or smallest < 0:
                best[node] -= smallest
        return best[0]
