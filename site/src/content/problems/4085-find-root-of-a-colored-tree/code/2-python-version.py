class Solution:
    def findColoredRoot(self, edges: list[list[int]], colors: str) -> int:
        n = len(colors)
        near = [[] for _ in range(n)]
        for u, v in edges:
            near[u].append(v)
            near[v].append(u)

        def valid(root: int) -> bool:
            stack = [(root, -1)]
            while stack:
                node, parent = stack.pop()
                children = [x for x in near[node] if x != parent]
                if len(children) > 2:
                    return False
                for x in children:
                    if colors[node] + colors[x] not in ("RB", "BW", "WR"):
                        return False
                    stack.append((x, node))
            return True

        return next((r for r in range(n) if valid(r)), -1)
