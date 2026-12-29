class Solution {
    public int minRotations(int n, String s) {
        int last = s.charAt(n - 1) - '0', prev = 0, total = 0, saving = 0;
        for (int i = 0; i < n; i++) {
            int digit = s.charAt(i) - '0';
            total += dist(prev, digit);
            // reverse the suffix starting here: enter it at the last digit
            saving = Math.max(saving, dist(prev, digit) - dist(prev, last));
            prev = digit;
        }
        return total - saving;
    }

    private int dist(int a, int b) {
        int d = Math.abs(a - b);
        return Math.min(d, 10 - d);
    }
}
