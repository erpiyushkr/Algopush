def dbscan(points, eps, min_samples):
    """points: list of tuples. Returns a label per point, -1 means noise."""
    def neighbours(i):
        return [j for j, q in enumerate(points)
                if sum((a - b) ** 2 for a, b in zip(points[i], q)) <= eps ** 2]

    labels = [None] * len(points)
    group = -1
    for i in range(len(points)):
        if labels[i] is not None:
            continue
        near = neighbours(i)
        if len(near) < min_samples:
            labels[i] = -1                      # noise, at least for now
            continue
        group += 1                              # a new core point
        labels[i] = group
        todo = near
        while todo:
            j = todo.pop()
            if labels[j] == -1:
                labels[j] = group               # a border point after all
            if labels[j] is not None:
                continue
            labels[j] = group
            further = neighbours(j)
            if len(further) >= min_samples:     # only core points go on
                todo.extend(further)
    return labels


line = [(1,), (2,), (3,), (9,), (14,), (15,), (16,), (17,)]
print(dbscan(line, eps=1, min_samples=3))       # [0, 0, 0, -1, 1, 1, 1, 1]
