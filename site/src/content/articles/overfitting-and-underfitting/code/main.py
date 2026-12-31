def predict(known, x, k):
    """Average of the k nearest measurements."""
    nearest = sorted(known, key=lambda p: (abs(p[0] - x), p[0]))[:k]
    return sum(y for _, y in nearest) / k


def error(known, points, k):
    return sum((predict(known, x, k) - y) ** 2 for x, y in points) / len(points)


measured = list(enumerate([0, 1, 1, 4, 5, 5, 4, 3, 2, 3, 1, -1]))
# new points in between, with the true value of the tent
new = [(x + 0.5, min(x + 0.5, 10.5 - x)) for x in range(11)]

for k in (1, 2, 3, 6, 12):
    print(k, round(error(measured, measured, k), 2), round(error(measured, new, k), 2))
# 1 0.0 0.61
# 2 0.5 0.45
# 3 0.64 0.25
# 6 2.62 1.21
# 12 3.56 2.76
