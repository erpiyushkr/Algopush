def cyk(words, word_rules, pair_rules, start="S"):
    """word_rules: {word: {symbols}}, pair_rules: {(left, right): {symbols}}"""
    n = len(words)
    # table[length][i]: symbols for the part of this length that starts at i
    table = [[set() for _ in range(n)] for _ in range(n + 1)]
    for i, word in enumerate(words):
        table[1][i] = set(word_rules.get(word, ()))
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            for cut in range(1, length):
                for left in table[cut][i]:
                    for right in table[length - cut][i + cut]:
                        table[length][i] |= pair_rules.get((left, right), set())
    return start in table[n][0]


word_rules = {"the": {"Det"}, "a": {"Det"}, "dog": {"N"}, "cat": {"N"}, "sees": {"V"}}
pair_rules = {("NP", "VP"): {"S"}, ("V", "NP"): {"VP"}, ("Det", "N"): {"NP"}}
print(cyk("the dog sees a cat".split(), word_rules, pair_rules))   # True
print(cyk("the dog a cat sees".split(), word_rules, pair_rules))   # False
