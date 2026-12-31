from heapq import heappush, heappop

class Solution:
    def earliestActivationTimes(self, n: int, edges: list[list[int]], requiredSignals: list[int]) -> list[int]:
        out = [[] for _ in range(n)]
        for u, v, delay in edges:
            out[u].append((v, delay))
        need = requiredSignals[:]
        need[0] = 1                     # the start counts as one signal to node 0
        time = [-1] * n
        signals = [(0, 0)]
        while signals:
            now, v = heappop(signals)
            need[v] -= 1
            if time[v] == -1 and need[v] == 0:
                time[v] = now
                for w, delay in out[v]:
                    heappush(signals, (now + delay, w))
        return time
