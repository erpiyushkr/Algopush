class Solution:
    def sumDecoded(self, nums: list[int]) -> int:
        MOD = 10**9 + 7
        total = 0
        for value in nums:
            digits, width = str(value)[:-1], value % 10
            x, y = int(digits[:width]), int(digits[width:])
            total += pow(x, y, MOD)               # built-in fast power
        return total % MOD
