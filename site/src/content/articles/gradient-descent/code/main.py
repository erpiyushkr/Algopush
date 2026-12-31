import random


def train_line(xs, ys, rate=0.05, epochs=200, batch=2, seed=0):
    """Fits y = w * x + b with mini-batches."""
    rng = random.Random(seed)
    order = list(range(len(xs)))
    w = b = 0.0
    for _ in range(epochs):                          # one epoch: every example once
        rng.shuffle(order)
        for i in range(0, len(order), batch):        # one iteration: one batch
            part = order[i:i + batch]
            errors = [(w * xs[j] + b - ys[j], xs[j]) for j in part]
            slope_w = 2 * sum(e * x for e, x in errors) / len(part)
            slope_b = 2 * sum(e for e, _ in errors) / len(part)
            w -= rate * slope_w
            b -= rate * slope_b
    return w, b


# The points lie on the line y = 2x + 1
w, b = train_line([0, 1, 2, 3], [1, 3, 5, 7])
print(round(w, 2), round(b, 2))                      # 2.0 1.0
