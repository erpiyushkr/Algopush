import math


def best_stump(xs, ys, weights):
    """The best single question: sign if x < limit, otherwise -sign."""
    limits = [min(xs) - 0.5] + [x + 0.5 for x in sorted(xs)]
    options = []
    for limit in limits:
        for sign in (1, -1):
            wrong = sum(w for x, y, w in zip(xs, ys, weights)
                        if (sign if x < limit else -sign) != y)
            options.append((wrong, limit, sign))
    return min(options)


def adaboost(xs, ys, rounds):
    weights = [1 / len(xs)] * len(xs)
    models = []                                     # (vote, limit, sign)
    for _ in range(rounds):
        wrong, limit, sign = best_stump(xs, ys, weights)
        wrong = max(wrong, 1e-10)
        vote = 0.5 * math.log((1 - wrong) / wrong)
        models.append((vote, limit, sign))
        weights = [w * math.exp(-vote * y * (sign if x < limit else -sign))
                   for x, y, w in zip(xs, ys, weights)]
        total = sum(weights)
        weights = [w / total for w in weights]      # mistakes now weigh more
    return models


def predict(models, x):
    score = sum(vote * (sign if x < limit else -sign) for vote, limit, sign in models)
    return 1 if score > 0 else -1


xs = list(range(10))
ys = [1, 1, 1, -1, -1, -1, 1, 1, 1, -1]
for rounds in (1, 2, 3):
    models = adaboost(xs, ys, rounds)
    print(rounds, sum(predict(models, x) != y for x, y in zip(xs, ys)))
# mistakes: 3 after round 1, 3 after round 2, 0 after round 3
