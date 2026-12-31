from collections import deque


def max_flow(limit, source, target):
    """limit[a][b] is the limit of the pipe from a to b"""
    room = [row[:] for row in limit]
    n, flow = len(room), 0
    while True:
        before = [-1] * n
        before[source] = source
        queue = deque([source])
        while queue and before[target] < 0:        # shortest path with room
            a = queue.popleft()
            for b in range(n):
                if before[b] < 0 and room[a][b] > 0:
                    before[b] = a
                    queue.append(b)
        if before[target] < 0:
            return flow
        path, b = [], target
        while b != source:
            path.append((before[b], b))
            b = before[b]
        amount = min(room[a][b] for a, b in path)
        for a, b in path:
            room[a][b] -= amount
            room[b][a] += amount                   # may be taken back later
        flow += amount
