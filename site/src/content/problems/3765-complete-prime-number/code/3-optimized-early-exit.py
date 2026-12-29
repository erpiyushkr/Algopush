class Solution:

    def isPrime(self, num: int) -> bool:
        if num <= 1:
            return False
        if num == 2 or num == 3:
            return True
        if num % 2 == 0 or num % 3 == 0:
            return False

        # 6k ± 1 optimization
        i = 5
        while i * i <= num:
            if num % i == 0 or num % (i + 2) == 0:
                return False
            i += 6
        return True

    def completePrime(self, num: int) -> bool:
        s = str(num)
        n = len(s)

        checked = set()

        # Check prefixes with early exit
        for i in range(n):
            prefix = int(s[:i + 1])
            if prefix not in checked:
                if not self.isPrime(prefix):
                    return False
                checked.add(prefix)

        # Check suffixes with early exit and reuse checked results
        for i in range(n - 1, -1, -1):
            suffix = int(s[i:])
            if suffix not in checked:
                if not self.isPrime(suffix):
                    return False
                checked.add(suffix)

        return True
