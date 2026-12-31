---
heading: "Python program to print prime numbers from 1 to 100"
title: "Python Program to Print Prime Numbers 1 to 100 | Algopush"
description: "Three ways to print the prime numbers from 1 to 100 in Python: a simple loop, a faster check, and the sieve. With the output and C++ and Java."
group: "Coding basics"
keywords: ["python program to print prime numbers from 1 to 100", "prime number program in python", "prime numbers 1 to 100", "sieve of eratosthenes", "check prime number", "python for beginners"]
about: "Prime number"
quick:
  what: "A prime number is larger than 1 and can be divided only by 1 and by itself. There are 25 prime numbers from 1 to 100."
  how: "Test every number from 2 to 100. If no smaller number divides it, print it. A faster way is the sieve: write down all numbers and cross out the multiples of each prime."
  idea: "It is enough to test divisors up to the square root of the number."
facts: [["Sieve, time", "O(n log log n)"], ["Sieve, space", "O(n)"]]
lesson: "The sieve on the numbers 2 to 9"
faq:
  - {q: "Is 1 a prime number?", a: "No. A prime number has exactly two divisors, 1 and itself. The number 1 has only one divisor."}
  - {q: "Is 2 a prime number?", a: "Yes. It is the smallest prime and the only even one. Every other even number can be divided by 2."}
  - {q: "Why is it enough to test up to the square root?", a: "Divisors come in pairs. If 91 = 7 × 13, then one of the two is not larger than the square root of 91, which is about 9.5. If no small divisor exists, there is no large one either."}
  - {q: "What does else mean after a for loop in Python?", a: "The else part runs only if the loop was not left with break. Here it means: no divisor was found, so the number is prime."}
related: ["coding-interview-patterns", "shors-algorithm", "diffie-hellman-key-exchange"]
practice: [4079, 3765, 4032]
sources: [["Python documentation: math.isqrt", "https://docs.python.org/3/library/math.html"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## The output

All three programs on this page find the same 25 numbers:

`2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97`

## Way 1: the simple loop

This version is best for understanding the idea. For each number, try all smaller numbers as divisors.

```py
for number in range(2, 101):
    for divisor in range(2, number):
        if number % divisor == 0:
            break                 # a divisor was found: not prime
    else:
        print(number, end=" ")    # no divisor was found
```

The `else` belongs to the inner `for`, not to the `if`. It runs only when the loop ends without `break`.

The range starts at 2, because 1 is not a prime number. It ends at 101, because `range` leaves out the last value.

## Way 2: stop at the square root

If a number has a divisor, it also has one that is not larger than its square root. For 97 you need to test only 2 to 9 instead of 2 to 96.

```py
from math import isqrt

def is_prime(number):
    if number < 2:
        return False
    for divisor in range(2, isqrt(number) + 1):
        if number % divisor == 0:
            return False
    return True

print([n for n in range(1, 101) if is_prime(n)])
```

`isqrt` gives the square root as a whole number without rounding errors. Do not forget the `+ 1`. Without it, 49 would be called prime, because 7 is never tested.

This is the best way when you want to test one single number.

## Way 3: the sieve of Eratosthenes

This method is more than 2,000 years old. It does not test numbers at all. It crosses out the wrong ones:

1. Write down all numbers from 2 to 100.
2. Take the smallest number that is not crossed out. It is prime.
3. Cross out its multiples.
4. Repeat until you have passed the square root of 100, which is 10.

What is left is prime. The animation shows it with the numbers up to 9. Below it, you find the full program.

<!-- lesson -->

## Why crossing out starts at the square

For the prime 5, the multiples 10, 15 and 20 were already crossed out by 2 and 3. The first new one is 5 × 5 = 25. So each prime can start at its own square. For 100, the last prime that crosses out anything is 7, because 11 × 11 = 121 is too large.

## Which way is the fastest?

| Way | Divisions or crossings up to 100 | Good for |
| --- | --- | --- |
| Simple loop | 1,133 | Learning |
| Square root | 236 | Testing one number |
| Sieve | 104 | All primes up to a limit |

Up to 100 you will not feel any difference. Up to ten million, the sieve needs seconds, while the simple loop would need a very long time.

## A task to try

Change the program so that it prints the sum of all primes from 1 to 100. The correct result is 1060. Then print pairs of primes with the difference 2, such as 11 and 13. There are eight such pairs below 100.

## Common mistakes

- **Printing 1.** Start the range at 2.
- **Putting `else` under the `if`.** Then the program prints a number again and again, once for every divisor that does not fit.
- **Using `range(2, 100)`.** The number 100 is not prime, so the output is right by luck. With a limit such as 97, the last prime would be missing.
- **Using `number ** 0.5` for very large numbers.** The result is rounded and can be wrong. Use `isqrt`.
