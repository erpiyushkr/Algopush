class Solution:
    def splitArray(self, nums: List[int]) -> int:
        n = len(nums)
        if n == 0:
            return 0

        # Create sieve array
        is_prime = [True] * n
        if n > 0:
            is_prime[0] = False
        if n > 1:
            is_prime[1] = False

        # Sieve of Eratosthenes
        i = 2
        while i * i < n:
            if is_prime[i]:
                j = i * i
                while j < n:
                    is_prime[j] = False
                    j += i
            i += 1

        sumA, sumB = 0, 0
        for i in range(n):
            if is_prime[i]:
                sumA += nums[i]
            else:
                sumB += nums[i]

        return abs(sumA - sumB)
