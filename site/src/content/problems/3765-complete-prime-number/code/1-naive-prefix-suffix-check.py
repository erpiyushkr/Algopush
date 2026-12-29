class Solution:

    def isPrime(self, num: int) -> bool:
        if num <= 1:
            return False
        if num == 2:
            return True
        if num % 2 == 0:
            return False

        for i in range(3, int(num**0.5) + 1, 2):
            if num % i == 0:
                return False
        return True

    def completePrime(self, num: int) -> bool:
        s = str(num)
        n = len(s)

        # Check all prefixes
        prefix = ""
        for i in range(n):
            prefix += s[i]
            if not self.isPrime(int(prefix)):
                return False

        # Check all suffixes
        suffix = ""
        for i in range(n - 1, -1, -1):
            suffix = s[i] + suffix
            if not self.isPrime(int(suffix)):
                return False

        return True
