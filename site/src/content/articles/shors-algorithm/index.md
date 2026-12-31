---
heading: "Shor's algorithm: factoring with a quantum computer"
title: "Shor's Algorithm Explained Step by Step | Algopush"
description: "How Shor's algorithm turns factoring into finding a period, why this threatens RSA, and a small example with 21 that you can check by hand."
group: "Security"
keywords: ["shor's algorithm", "quantum factoring", "rsa encryption", "quantum computing algorithms", "period finding", "post quantum cryptography"]
about: "Shor's algorithm"
quick:
  what: "A method that splits a large number into its factors with the help of a quantum computer. RSA encryption is safe only as long as nobody can do this."
  how: "Choose a number a. Look at the powers of a modulo N. They repeat after some steps, the period. If the period is r, the numbers a^(r/2) - 1 and a^(r/2) + 1 often share a factor with N."
  idea: "Only one step needs a quantum computer: finding the period. The rest is school mathematics."
facts: [["Quantum steps", "about (log N)³"], ["Result", "a factor of N"]]
lesson: "Splitting 21 with the powers of 2"
faq:
  - {q: "Has Shor's algorithm broken RSA?", a: "No. RSA uses numbers with 2,048 bits or more. Today's quantum computers make far too many errors for numbers of that size."}
  - {q: "Why is finding the period hard for a normal computer?", a: "The period can be almost as large as N itself. For a number with 600 digits, no normal computer can try that many powers."}
  - {q: "What does the quantum part do?", a: "It prepares all exponents at the same time and uses the quantum Fourier transform. Amplitudes that do not fit the period cancel out, so a measurement gives information about the period."}
  - {q: "What is used instead of RSA?", a: "Methods based on other problems, for example on lattices. The first standards for this post-quantum cryptography were published in 2024 by NIST in the USA."}
related: ["grovers-algorithm", "diffie-hellman-key-exchange", "python-program-prime-numbers-1-to-100"]
practice: [3765, 4032]
sources: [["Peter W. Shor: Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", "https://arxiv.org/abs/quant-ph/9508027"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## Why factoring matters

Multiplying two large primes is easy. Going back from the product to the primes is hard. The security of RSA rests on this difference. In 1994 Peter Shor showed that a quantum computer could go back quickly. Since then, quantum computers have been a topic for security experts.

## From factors to a period

Take N = 21, and choose a = 2. Look at the powers of 2, always modulo 21:

`2, 4, 8, 16, 11, 1, 2, 4, 8, ...`

After six steps the 1 appears, and everything starts again. The period is r = 6.

This means that 2⁶ - 1 can be divided by 21. Now comes a formula from school:

`2⁶ - 1 = (2³ - 1) × (2³ + 1) = 7 × 9`

So 7 × 9 can be divided by 21, but neither 7 nor 9 can be divided by 21 alone. The factors of 21 must be split between them. The greatest common divisor finds them:

- gcd(7, 21) = 7
- gcd(9, 21) = 3

<!-- lesson -->

## The full recipe

1. If N is even, the factor is 2.
2. Choose a random a between 2 and N - 1.
3. If gcd(a, N) is larger than 1, you were lucky. This is a factor.
4. Find the period r of the powers of a modulo N. **Only this step uses the quantum computer.**
5. If r is odd, start again with another a.
6. If a^(r/2) leaves the remainder N - 1, start again as well.
7. Otherwise gcd(a^(r/2) - 1, N) is a factor.

For numbers with at least two different odd prime factors, a random a works with a chance of at least one half. So a few attempts are enough.

## An unlucky choice

Take N = 21 and a = 5. The powers are 5, 4, 20, 16, 17, 1, so the period is 6 again. The middle value is 5³ mod 21 = 20, which is N - 1. Then 20 + 1 = 21 is divisible by 21 completely, and the greatest common divisors are 1 and 21. No factor was found. Step 6 catches this case.

## What makes the quantum computer fast

A normal computer has to walk through the powers until the 1 appears. A quantum computer puts all exponents into one state and calculates the powers for all of them in one go. Measuring now would give only one random power. The quantum Fourier transform first turns the regular repetition into a few high peaks. A measurement hits one of the peaks, and its position tells the period.

The number of steps grows only with the number of digits, roughly with its third power. The best known method for normal computers grows much faster.

## About the code

The code finds the period by simply trying. For 21 that is fast. It shows the whole recipe correctly, but it does not have the speed of a quantum computer.

## Common mistakes

- **Thinking that a quantum computer tries all factors.** It never tests factors. It finds a period.
- **Forgetting the checks in steps 5 and 6.** Without them you get the useless factors 1 and N.
- **Using it on a power of a prime.** Numbers such as 9 or 27 must be tested separately before.
