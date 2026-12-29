class Solution {
    public long minimumMaxValue(int n, int index, int value) {
        if (value == 1) return -1;

        long p = value;  // smallest prime factor
        for (long d = 2; d * d <= value; d++) {
            if (value % d == 0) {
                p = d;
                break;
            }
        }

        if (index > (value - p) / 2) return -1;

        long right = n - 1 - index;
        if (right == 0) return value;
        return value + p + 2 * (right - 1);
    }
}
