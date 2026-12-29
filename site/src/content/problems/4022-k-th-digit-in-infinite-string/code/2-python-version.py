class Solution:
    def kthDigit(self, k: int) -> int:
        text = "123456789"
        block = 1
        while len(text) < k:
            numbers = [str(10 * block + d) for d in range(10)]
            text += "".join(numbers[::-1] if block % 2 else numbers)
            block += 1
        return int(text[k - 1])
