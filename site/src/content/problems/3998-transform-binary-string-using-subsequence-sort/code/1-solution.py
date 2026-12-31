class Solution:
    def transformStr(self, s: str, strs: list[str]) -> list[bool]:
        ones = s.count("1")

        def fits(p: str) -> bool:
            marks = p.count("?")
            need = ones - p.count("1")
            if not 0 <= need <= marks:
                return False
            # the first marks become 0, the last ones become 1
            filled = p.replace("?", "0", marks - need).replace("?", "1")
            lead = 0
            for a, b in zip(s, filled):
                lead += (a == "1") - (b == "1")
                if lead < 0:
                    return False
            return True

        return [fits(p) for p in strs]
