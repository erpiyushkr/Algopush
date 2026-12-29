class Solution:
    def reorderedPowerOf2(self, n: int) -> bool:
        # Precompute all powers of 2 from 2^0 to 2^29
        power_set = set()
        for i in range(30):
            num = 1 << i
            s = sorted(str(num))
            power_set.add(tuple(s))

        # Process input n
        t = tuple(sorted(str(n)))
        return t in power_set
