class Solution {
    public int divisibleGame(int[] nums) {
        TreeSet<Integer> primes = new TreeSet<>(List.of(2));
        for (int x : nums) {
            for (int p = 2; p * p <= x; p++)
                while (x % p == 0) { primes.add(p); x /= p; }
            if (x > 1) primes.add(x);
        }
        long best = Long.MIN_VALUE, k = 2;
        for (int p : primes) {
            long run = 0, top = Long.MIN_VALUE;
            for (int x : nums) {
                run = Math.max(run, 0) + (x % p == 0 ? x : -x);
                top = Math.max(top, run);
            }
            if (top > best) { best = top; k = p; }
        }
        return (int) Math.floorMod(best * k, 1_000_000_007L);
    }
}
