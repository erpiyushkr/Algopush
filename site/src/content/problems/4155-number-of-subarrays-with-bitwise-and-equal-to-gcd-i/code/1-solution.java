class Solution {
    public long countSubarrays(int[] nums) {
        int[] and = new int[70], gcd = new int[70];
        long[] count = new long[70];
        int size = 0;
        long total = 0;
        for (int x : nums) {
            and[size] = x; gcd[size] = x; count[size++] = 1;   // the subarray [x]
            int kept = 0;
            for (int i = 0; i < size; i++) {
                int a = and[i] & x, g = gcd(gcd[i], x);
                long c = count[i];
                if (kept > 0 && and[kept - 1] == a && gcd[kept - 1] == g) count[kept - 1] += c;
                else { and[kept] = a; gcd[kept] = g; count[kept++] = c; }
            }
            size = kept;
            for (int i = 0; i < size; i++) if (and[i] == gcd[i]) total += count[i];
        }
        return total;
    }

    private int gcd(int a, int b) {
        return b == 0 ? a : gcd(b, a % b);
    }
}
