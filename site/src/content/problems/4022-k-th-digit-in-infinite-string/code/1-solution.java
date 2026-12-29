class Solution {
    public int kthDigit(long k) {
        long len = 1, count = 9, start = 1;
        while (k > len * count) {              // skip all numbers with len digits
            k -= len * count;
            len++;
            count *= 10;
            start *= 10;
        }
        long number = start + (k - 1) / len;
        if (number / 10 % 2 == 1) {            // odd block: written backwards
            number = number / 10 * 10 + 9 - number % 10;
        }
        return Long.toString(number).charAt((int) ((k - 1) % len)) - '0';
    }
}
