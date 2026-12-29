class Solution:
    def reorderedPowerOf2(self, n: int) -> bool:
        # Get digit frequency of input n
        s = str(n)
        freq_n = [0] * 10
        for char in s:
            freq_n[int(char)] += 1

        # Compare with all powers of 2
        for i in range(30):
            power = 1 << i
            t = str(power)
            if len(t) != len(s):
                continue

            freq_power = [0] * 10
            for char in t:
                freq_power[int(char)] += 1

            if freq_n == freq_power:
                return True

        return False
