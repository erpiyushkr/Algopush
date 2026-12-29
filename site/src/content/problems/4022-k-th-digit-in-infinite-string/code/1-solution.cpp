class Solution {
public:
    int kthDigit(long long k) {
        long long len = 1, count = 9, start = 1;
        while (k > len * count) {              // skip all numbers with len digits
            k -= len * count;
            len++;
            count *= 10;
            start *= 10;
        }
        long long number = start + (k - 1) / len;
        if (number / 10 % 2 == 1) {            // odd block: written backwards
            number = number / 10 * 10 + 9 - number % 10;
        }
        return to_string(number)[(k - 1) % len] - '0';
    }
};
