import heapq


def forwarding_table(links, start):
    """links: {router: {neighbour: cost}}"""
    table = {}                              # target: (cost, next router)
    heap = [(0, start, None)]
    while heap:
        cost, router, first = heapq.heappop(heap)
        if router in table:
            continue                        # already finished
        table[router] = (cost, first)
        for neighbour, extra in links[router].items():
            if neighbour not in table:
                step = neighbour if router == start else first
                heapq.heappush(heap, (cost + extra, neighbour, step))
    del table[start]
    return table
