class Solution:
    def earliestActivationTimes(self, n: int, edges: list[list[int]], requiredSignals: list[int]) -> list[int]:
        INF = float("inf")
        time = [0] + [INF] * (n - 1)
        while True:
            arrivals = [[] for _ in range(n)]
            for u, v, delay in edges:
                arrivals[v].append(time[u] + delay)
            new = [0]
            for v in range(1, n):
                k = requiredSignals[v]
                new.append(sorted(arrivals[v])[k - 1] if len(arrivals[v]) >= k else INF)
            if new == time:
                return [-1 if t == INF else t for t in time]
            time = new
