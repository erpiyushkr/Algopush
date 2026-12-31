import math


def sigmoid(z):
    return 1 / (1 + math.exp(-z))


def train(rows, answers, rate=0.1, rounds=5000):
    """rows: lists of inputs, answers: 0 or 1. Returns weights and bias."""
    weights, bias = [0.0] * len(rows[0]), 0.0
    for _ in range(rounds):
        step, step_bias = [0.0] * len(weights), 0.0
        for x, y in zip(rows, answers):
            p = sigmoid(sum(w * v for w, v in zip(weights, x)) + bias)
            for i, v in enumerate(x):
                step[i] += (p - y) * v            # direction that raises the loss
            step_bias += p - y
        weights = [w - rate * s / len(rows) for w, s in zip(weights, step)]
        bias -= rate * step_bias / len(rows)
    return weights, bias


hours = [[1], [2], [3], [3.5], [4], [4.5], [5], [6]]
passed = [0, 0, 0, 1, 0, 1, 1, 1]
(w,), b = train(hours, passed)
print("border at", round(-b / w, 1), "hours")     # border at 3.7 hours
