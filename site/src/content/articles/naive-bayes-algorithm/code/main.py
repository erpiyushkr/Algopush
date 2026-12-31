import math
from collections import Counter


class NaiveBayes:
    def fit(self, texts, classes):
        self.total = Counter(classes)                       # texts per class
        self.words = {c: Counter() for c in self.total}     # word counts per class
        for text, c in zip(texts, classes):
            self.words[c].update(text.split())
        self.known = set().union(*self.words.values())
        return self

    def scores(self, text):
        result = {}
        for c, counts in self.words.items():
            size = sum(counts.values()) + len(self.known)
            score = math.log(self.total[c] / sum(self.total.values()))
            for word in text.split():
                if word in self.known:
                    score += math.log((counts[word] + 1) / size)
            result[c] = score
        return result

    def predict(self, text):
        scores = self.scores(text)
        return max(scores, key=scores.get)


model = NaiveBayes().fit(
    ["win money now", "win prize", "meeting now", "lunch tomorrow"],
    ["spam", "spam", "normal", "normal"],
)
print(model.predict("win now"))             # spam
print(model.predict("lunch meeting"))       # normal
