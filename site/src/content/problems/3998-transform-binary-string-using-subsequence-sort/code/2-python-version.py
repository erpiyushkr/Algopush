class Solution:
    def transformStr(self, s: str, strs: list[str]) -> list[bool]:
        reachable = [s]
        for t in reachable:
            for i in range(len(t)):
                for j in range(i + 1, len(t)):
                    if t[i] == "1" and t[j] == "0":
                        u = t[:i] + "0" + t[i + 1:j] + "1" + t[j + 1:]
                        if u not in reachable:
                            reachable.append(u)
        return [any(all(a in (b, "?") for a, b in zip(p, t)) for t in reachable) for p in strs]
