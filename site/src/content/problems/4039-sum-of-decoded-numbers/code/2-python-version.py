class Solution:
    def sumDecoded(self, nums: list[int]) -> int:
        MOD, total = 10**9 + 7, 0
        for value in nums:
            d, width = divmod(value, 10)
            p = 1
            while d // p >= 10**width:            # x still has too many digits
                p *= 10
            x, y = divmod(d, p)
            power = 1
            for _ in range(y):
                power = power * x % MOD
            total += power
        return total % MOD
