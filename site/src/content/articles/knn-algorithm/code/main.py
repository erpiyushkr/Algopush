from collections import Counter


def knn(known, new, k):
    """known: list of (marks, label). Returns the label with most votes."""
    def distance(item):
        return sum((a - b) ** 2 for a, b in zip(item[0], new))

    nearest = sorted(known, key=distance)[:k]
    votes = Counter(label for _, label in nearest)
    return votes.most_common(1)[0][0]


fruit = [((7, 8), "apple"), ((8, 7), "apple"), ((6, 9), "apple"),
         ((9, 2), "banana"), ((8, 1), "banana"), ((7, 3), "banana")]
print(knn(fruit, (7, 6), k=3))       # apple
