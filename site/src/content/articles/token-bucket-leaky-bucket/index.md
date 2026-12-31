---
heading: "Token bucket and leaky bucket algorithms"
title: "Token Bucket vs Leaky Bucket: Example and Code | Algopush"
description: "How the token bucket and leaky bucket algorithms limit traffic, compared second by second on the same data, with tested code."
group: "Operating systems"
keywords: ["token bucket algorithm", "leaky bucket algorithm", "rate limiting", "traffic shaping", "api rate limiter", "computer networks"]
about: "Token bucket"
quick:
  what: "Two ways to limit how fast packets or requests pass. Networks use them to shape traffic, and web services use them to limit how often a client may call."
  how: "A token bucket fills with tokens at a fixed rate, and each packet pays one token. A leaky bucket stores packets in a queue and sends them at a fixed rate."
  idea: "Both allow the same average speed. The token bucket lets a burst through at once, the leaky bucket flattens it."
facts: [["Each packet", "O(1)"], ["Token bucket memory", "O(1)"]]
lesson: "A token bucket, second by second"
faq:
  - {q: "Which one should an API use?", a: "Usually the token bucket. People and programs send requests in bursts, and a short burst does no harm as long as the average stays low."}
  - {q: "Which one gives a steady output?", a: "The leaky bucket. It never sends faster than its rate, whatever arrives. That helps when the next machine cannot handle peaks."}
  - {q: "How large should the bucket be?", a: "The bucket size is the largest burst you accept. The rate is the average you accept. Choose both from what the system behind the limit can handle."}
  - {q: "Do I need a timer that adds tokens?", a: "No. Store the time of the last request. At the next request, calculate how many tokens would have been added since then."}
related: ["distance-vector-routing-algorithm", "link-state-routing-algorithm", "page-replacement-algorithms"]
practice: [4130, 4025]
sources: [["RFC 2697: A Single Rate Three Color Marker", "https://www.rfc-editor.org/rfc/rfc2697"]]
published: "2026-12-31"
updated: "2026-12-31"
---

## The problem

A line or a server can handle a certain amount per second. Traffic does not arrive evenly. There are quiet seconds and sudden peaks. Without a limit, one busy sender can fill the line for everybody. A limiter decides, for every packet, whether it may pass now.

## Token bucket

Imagine a bucket that holds at most 4 tokens. One new token drops in every second. A packet needs one token to pass. If the bucket is full, new tokens are lost.

A quiet time fills the bucket. After that, a burst of up to 4 packets passes at once. In the long run no more than one packet per second gets through, because tokens do not come faster.

## Leaky bucket

Now imagine a bucket with a hole. Packets are poured in at the top, and one packet per second drips out at the bottom. If the bucket is full, new packets are lost. The output is even, no matter how uneven the input is.

## The same traffic through both

Both buckets have the size 4 and the rate 1 per second. The token bucket starts full, the leaky bucket starts empty.

| Second | Arrive | Token bucket sends | Leaky bucket sends |
| --- | --- | --- | --- |
| 0 | 3 | 3 | 1 |
| 1 | 2 | 2 | 1 |
| 2 | 0 | 0 | 1 |
| 3 | 3 | 2 | 1 |
| 4 | 1 | 1 | 1 |
| 5 | 4 | 1 | 1 |

Both drop 4 packets here. The difference is the shape. The token bucket sends 3 packets in the first second. The leaky bucket sends exactly one per second and still has 3 packets waiting at the end.

<!-- lesson -->

## How a real limiter does it

The version above works in whole seconds. A real limiter works with the clock and needs only two numbers per client: the tokens that were left, and the time of the last request.

```py
import time

class Limiter:
    def __init__(self, rate, capacity, now=time.monotonic):
        self.rate, self.capacity, self.now = rate, capacity, now
        self.tokens, self.last = capacity, now()

    def allow(self):
        t = self.now()
        self.tokens = min(self.capacity, self.tokens + (t - self.last) * self.rate)
        self.last = t
        if self.tokens < 1:
            return False
        self.tokens -= 1
        return True
```

Use a clock that never jumps, such as `time.monotonic`. The normal clock can be set back, and then the limiter would add negative tokens.

A web service that refuses a request normally answers with the status code 429, "Too Many Requests".

## Which one to choose

| | Token bucket | Leaky bucket |
| --- | --- | --- |
| Burst | Passes, up to the bucket size | Waits in the queue |
| Output | Uneven | Even |
| Delay | None for packets that pass | Packets may wait |
| Stores | One number | The waiting packets |

## Common mistakes

- **Letting tokens grow without a limit.** After a quiet night, a client could then send thousands of requests at once.
- **Mixing up what is stored.** One bucket holds permissions, the other holds packets.
- **Two versions of the leaky bucket.** Some books describe it as a counter instead of a queue. That version drops packets instead of delaying them and behaves like a token bucket. Check which one your course means.
