class Solution:
    def checkPrimeFrequency(self, nums: List[int]) -> bool:
        # Predefined prime frequencies
        primes = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41,
                  43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97}

        freq = {}
        for num in nums:
            freq[num] = freq.get(num, 0) + 1

        for count in freq.values():
            if count in primes:
                return True
        return False
