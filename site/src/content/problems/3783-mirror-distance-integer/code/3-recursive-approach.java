class Solution {
    private int reverseRecursive(int num, int rev) {
        if (num == 0) {
            return rev;
        }
        int digit = num % 10;
        return reverseRecursive(num / 10, rev * 10 + digit);
    }

    public int mirrorDistance(int n) {
        int reversed = reverseRecursive(n, 0);
        return Math.abs(n - reversed);
    }
}
