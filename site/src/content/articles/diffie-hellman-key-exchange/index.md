---
heading: "Diffie-Hellman key exchange algorithm"
title: "Diffie-Hellman Key Exchange: Example and Code | Algopush"
description: "How two people agree on a secret while everybody listens: the Diffie-Hellman key exchange with small numbers, its limits, and tested code."
group: "Security"
keywords: ["diffie hellman key exchange algorithm", "diffie hellman algorithm", "discrete logarithm", "modular exponentiation", "public key cryptography", "network security"]
about: "Diffie-Hellman key exchange"
quick:
  what: "It lets two people agree on a common secret over a line that everybody can listen to. They never send the secret itself."
  how: "Both use the same public numbers p and g. Each picks a private number and sends g to the power of it, modulo p. Each raises the received number to the own private number. Both get the same result."
  idea: "Raising to a power is easy. Finding the exponent again is extremely hard when the numbers are large."
facts: [["One power", "O(log n) steps"], ["Sent over the line", "2 numbers"]]
lesson: "Asha and Ben agree on a secret"
faq:
  - {q: "Is Diffie-Hellman an encryption method?", a: "No. It only creates a common secret. A key is made from this secret, and a fast method such as AES then encrypts the messages."}
  - {q: "What is a man-in-the-middle attack?", a: "Someone sits between the two and runs a separate exchange with each of them. Diffie-Hellman alone cannot notice this. The numbers must be signed, as in the secure connection of a web browser."}
  - {q: "How large must the numbers be?", a: "For the classic version, the prime p should have at least 2,048 bits, which is more than 600 decimal digits. The version with elliptic curves needs only about 256 bits."}
  - {q: "Can a quantum computer break it?", a: "A large, reliable quantum computer could, with Shor's algorithm. Such a machine does not exist today, but new methods that resist it are already being introduced."}
related: ["shors-algorithm", "grovers-algorithm", "sql-injection"]
practice: [4126, 3765, 4010]
sources: [["RFC 7919: Negotiated Finite Field Diffie-Hellman Ephemeral Parameters for TLS", "https://www.rfc-editor.org/rfc/rfc7919"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## The problem

Asha and Ben want to write secret messages. For this they need a common key. But they have never met, and everything they send can be read by others. How can they agree on a key without sending it?

For a long time this seemed impossible. In 1976 Whitfield Diffie and Martin Hellman published a way.

## The idea with colours

Both start with the same yellow paint, which everybody knows. Each adds a secret colour of their own. They exchange the mixtures. Then each adds the own secret colour to the mixture of the other. Now both have the same colour: yellow with both secrets.

A listener has seen yellow and the two mixtures. To get the final colour, the listener would have to take a mixture apart, and this is very hard.

## The same with numbers

Mixing becomes "raise to a power and take the remainder". The public numbers in our example are the prime p = 47 and the base g = 5.

| | Asha | Ben |
| --- | --- | --- |
| Private number | 9 | 14 |
| Sends | 5⁹ mod 47 = 40 | 5¹⁴ mod 47 = 27 |
| Receives | 27 | 40 |
| Calculates | 27⁹ mod 47 = 34 | 40¹⁴ mod 47 = 34 |

Both have 34, and this number was never sent.

<!-- lesson -->

## Why both get the same number

Asha calculates (g^b)^a and Ben calculates (g^a)^b. Both are g^(a × b), because the order of exponents does not matter. Taking the remainder in between changes nothing in the end result.

## What the listener sees

A listener knows 47, 5, 40 and 27. To find the secret, they must answer: 5 to which power gives 40, modulo 47?

With such small numbers you can try all of them. The answer 9 is found in nine steps. For a prime with more than 600 digits, no known method on normal computers finishes in any useful time. This task is called the **discrete logarithm problem**.

The remainder is what makes it hard. Without it, a logarithm would give the answer at once. With it, the powers jump around: 5, 25, 31, 14, 23, 21 and so on.

## Calculating large powers

Nobody multiplies 5 by itself a trillion times. The code squares instead: 5, 5², 5⁴, 5⁸. For 5⁹ you need 5⁸ × 5. A number with 2,048 bits takes about 2,048 squarings and at most as many multiplications. In Python the function `pow(g, a, p)` does this.

## What it does not do

Diffie-Hellman protects against listening. It does not tell you who is on the other side. An attacker in the middle could say "I am Ben" to Asha and "I am Asha" to Ben. For this reason, real protocols sign the exchanged numbers.

If both sides pick new private numbers for every connection, old messages stay safe even if a long-term key is stolen later. This property is called forward secrecy.

## Common mistakes

- **Using this code for real secrets.** It is made for learning. Real programs use tested libraries and fixed, checked values for p and g.
- **Choosing random numbers with a normal random function.** Private numbers need a random source made for security, for example `secrets` in Python.
- **Using the result directly as a key.** The shared number first goes through a key derivation function.
