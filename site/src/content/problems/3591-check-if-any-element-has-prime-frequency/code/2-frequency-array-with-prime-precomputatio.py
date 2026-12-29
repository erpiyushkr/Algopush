class Solution:
    def checkPrimeFrequency(self, nums: List[int]) -> bool:
        # Precompute primes up to 100
        is_prime = [True] * 101
        is_prime[0] = is_prime[1] = False
        for i in range(2, 101):
            if is_prime[i]:
                for j in range(i*i, 101, i):
                    is_prime[j] = False

        # Count frequencies
        freq = [0] * 101
        for num in nums:
            if 0 <= num <= 100:
                freq[num] += 1

        # Check frequencies
        for count in freq:
            if count > 0 and is_prime[count]:
                return True
        return False
