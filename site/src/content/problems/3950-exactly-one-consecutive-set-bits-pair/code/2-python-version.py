class Solution:
    def consecutiveSetBits(self, n: int) -> bool:
        bits = bin(n)[2:]
        pairs = 0
        for left, right in zip(bits, bits[1:]):
            if left == right == "1":
                pairs += 1
        return pairs == 1
