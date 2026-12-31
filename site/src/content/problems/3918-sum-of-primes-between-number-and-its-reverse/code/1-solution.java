class Solution {
    public int sumOfPrimesInRange(int n) {
        int r = 0;
        for (int rest = n; rest > 0; rest /= 10) r = r * 10 + rest % 10;
        int sum = 0;
        for (int x = Math.min(n, r); x <= Math.max(n, r); x++)
            if (isPrime(x)) sum += x;
        return sum;
    }

    private boolean isPrime(int x) {
        for (int d = 2; d * d <= x; d++)
            if (x % d == 0) return false;
        return x > 1;
    }
}
