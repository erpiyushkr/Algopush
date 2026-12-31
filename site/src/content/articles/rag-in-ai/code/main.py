import math
from collections import Counter


def similarity(a, b):
    """Cosine similarity of two texts, based on word counts."""
    a, b = Counter(a.lower().split()), Counter(b.lower().split())
    common = sum(a[word] * b[word] for word in a)
    length = math.sqrt(sum(v * v for v in a.values()) * sum(v * v for v in b.values()))
    return common / length if length else 0.0


def build_prompt(question, notes, top=2):
    best = sorted(notes, key=lambda n: similarity(question, n), reverse=True)[:top]
    lines = "\n".join(f"- {note}" for note in best)
    return f"Answer with the help of these notes only.\n{lines}\nQuestion: {question}"


notes = [
    "books can be borrowed for 14 days",
    "late books cost 2 rupees per day",
    "the library opens at 9 on weekdays",
    "students can borrow 4 books",
]
question = "how many days can books be borrowed"
print([round(similarity(question, n), 2) for n in notes])   # [0.71, 0.14, 0.0, 0.34]
print(build_prompt(question, notes))                        # send this to a model
