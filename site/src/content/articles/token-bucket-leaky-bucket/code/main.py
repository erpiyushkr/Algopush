def token_bucket(arrivals, capacity, rate):
    tokens, sent = capacity, []
    for second, packets in enumerate(arrivals):
        if second > 0:
            tokens = min(capacity, tokens + rate)
        passed = min(packets, tokens)
        tokens -= passed
        sent.append(passed)            # the rest is dropped
    return sent


def leaky_bucket(arrivals, capacity, rate):
    waiting, sent = 0, []
    for packets in arrivals:
        waiting = min(capacity, waiting + packets)   # overflow is dropped
        out = min(waiting, rate)
        waiting -= out
        sent.append(out)
    return sent
