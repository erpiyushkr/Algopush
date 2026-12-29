class Solution:
    def kthDigit(self, k: int) -> int:
        length, count, start = 1, 9, 1
        while k > length * count:              # skip all numbers of this length
            k -= length * count
            length += 1
            count *= 10
            start *= 10
        q, position = divmod(k - 1, length)
        number = start + q
        if number // 10 % 2:                   # odd block: written backwards
            number = number // 10 * 10 + 9 - number % 10
        return int(str(number)[position])
