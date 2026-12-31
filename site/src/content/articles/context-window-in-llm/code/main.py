def tokens(text):
    """Rough estimate for English. Use the model's own tokenizer for exact numbers."""
    return max(1, round(len(text) / 4))


def fit(messages, limit, answer=0, count=tokens):
    """Keeps the first message and as many of the newest ones as fit."""
    first, rest = messages[0], messages[1:]
    free = limit - answer - count(first)
    if free < 0:
        raise ValueError("the instructions alone are too long")
    kept = []
    for message in reversed(rest):           # newest first
        if count(message) > free:
            break                            # leave no gap in the chat
        free -= count(message)
        kept.append(message)
    return [first] + kept[::-1]


# The numbers stand for the token counts of five messages
chat = [20, 30, 50, 25, 40]
print(fit(chat, limit=120, count=lambda n: n))              # [20, 25, 40]
print(fit(chat, limit=120, answer=40, count=lambda n: n))   # [20, 40]
