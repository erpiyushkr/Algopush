def scores(truth, said):
    """Both lists hold 1 for yes and 0 for no."""
    pairs = list(zip(truth, said))
    tp = pairs.count((1, 1))
    fn = pairs.count((1, 0))
    fp = pairs.count((0, 1))
    tn = pairs.count((0, 0))
    precision = tp / (tp + fp) if tp + fp else 0.0
    recall = tp / (tp + fn) if tp + fn else 0.0
    both = precision + recall
    return {
        "accuracy": (tp + tn) / len(pairs),
        "precision": precision,
        "recall": recall,
        "f1": 2 * precision * recall / both if both else 0.0,
    }


truth = [1, 1, 1, 1, 0, 0, 0, 0]
said = [1, 1, 0, 0, 1, 0, 0, 0]
for name, value in scores(truth, said).items():
    print(f"{name}: {value:.1%}")
# accuracy: 62.5%, precision: 66.7%, recall: 50.0%, f1: 57.1%
