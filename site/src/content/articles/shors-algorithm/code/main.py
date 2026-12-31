import math
import random


def period(a, n):
    """Smallest r with a ** r % n == 1. A quantum computer would do this part."""
    r, value = 1, a % n
    while value != 1:
        value = value * a % n
        r += 1
    return r


def shor(n, rng=random):
    """A factor of n. n must not be a prime or a power of a prime."""
    if n % 2 == 0:
        return 2
    while True:
        a = rng.randrange(2, n)
        common = math.gcd(a, n)
        if common > 1:
            return common                      # a lucky hit
        r = period(a, n)
        if r % 2:
            continue
        half = pow(a, r // 2, n)
        if half == n - 1:
            continue
        return math.gcd(half - 1, n)


print(period(2, 21))                           # 6
print(math.gcd(2 ** 3 - 1, 21), math.gcd(2 ** 3 + 1, 21))   # 7 3
print(shor(8051) in (83, 97))                  # True
