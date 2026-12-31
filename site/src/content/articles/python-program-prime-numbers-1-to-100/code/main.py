def primes_up_to(limit):
    prime = [True] * (limit + 1)
    prime[0:2] = [False] * len(prime[0:2])      # 0 and 1 are not prime
    p = 2
    while p * p <= limit:
        if prime[p]:
            for multiple in range(p * p, limit + 1, p):
                prime[multiple] = False         # cross out
        p += 1
    return [n for n in range(limit + 1) if prime[n]]


print(*primes_up_to(100))
