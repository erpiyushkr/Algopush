import math


def grover(n, marked, rounds=None):
    """Simulates the amplitudes. Returns the chance of every item."""
    if rounds is None:
        rounds = max(1, math.floor(math.pi / 4 * math.sqrt(n)))
    amplitude = [1 / math.sqrt(n)] * n
    for _ in range(rounds):
        amplitude[marked] = -amplitude[marked]           # mark
        average = sum(amplitude) / n
        amplitude = [2 * average - a for a in amplitude] # mirror
    return [a * a for a in amplitude]


print([round(c, 3) for c in grover(4, marked=2)])        # [0.0, 0.0, 1.0, 0.0]
for rounds in range(4):
    print(rounds, f"{grover(8, 5, rounds)[5]:.1%}")      # 12.5%, 78.1%, 94.5%, 33.0%
print(f"{grover(1000, 7)[7]:.2%}")                       # after 24 rounds
