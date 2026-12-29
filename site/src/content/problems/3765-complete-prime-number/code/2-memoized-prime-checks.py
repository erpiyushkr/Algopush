class Solution:

    def __init__(self):
        self.memo = {}

    def isPrime(self, num: int) -> bool:
        if num in self.memo:
            return self.memo[num]

        if num <= 1:
            self.memo[num] = False
            return False
        if num == 2:
            self.memo[num] = True
            return True
        if num % 2 == 0:
            self.memo[num] = False
            return False

        for i in range(3, int(num**0.5) + 1, 2):
            if num % i == 0:
                self.memo[num] = False
                return False

        self.memo[num] = True
        return True

    def completePrime(self, num: int) -> bool:
        s = str(num)
        n = len(s)

        numbers_to_check = set()

        # Collect all prefixes
        prefix = ""
        for i in range(n):
            prefix += s[i]
            numbers_to_check.add(int(prefix))

        # Collect all suffixes
        suffix = ""
        for i in range(n - 1, -1, -1):
            suffix = s[i] + suffix
            numbers_to_check.add(int(suffix))

        # Check all unique numbers
        for number in numbers_to_check:
            if not self.isPrime(number):
                return False

        return True
