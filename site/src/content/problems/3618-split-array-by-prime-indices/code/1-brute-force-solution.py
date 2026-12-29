class Solution:
    def isPrime(self, n: int) -> bool:
        if n <= 1:
            return False
        i = 2
        while i * i <= n:
            if n % i == 0:
                return False
            i += 1
        return True

    def splitArray(self, nums: List[int]) -> int:
        sumA, sumB = 0, 0
        n = len(nums)
        for i in range(n):
            if self.isPrime(i):
                sumA += nums[i]
            else:
                sumB += nums[i]
        return abs(sumA - sumB)
