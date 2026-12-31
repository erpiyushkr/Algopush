def power(base, exponent, modulus):
    """base ** exponent % modulus, with repeated squaring"""
    result = 1
    base %= modulus
    while exponent:
        if exponent & 1:
            result = result * base % modulus
        base = base * base % modulus
        exponent >>= 1
    return result


p, g = 47, 5                       # public
a, b = 9, 14                       # private: Asha and Ben

from_asha = power(g, a, p)         # 40 goes over the line
from_ben = power(g, b, p)          # 27 goes over the line

print(from_asha, from_ben)
print(power(from_ben, a, p))       # Asha: 34
print(power(from_asha, b, p))      # Ben:  34
