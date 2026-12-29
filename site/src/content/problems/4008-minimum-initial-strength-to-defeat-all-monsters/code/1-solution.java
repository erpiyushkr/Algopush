class Solution {
    public long minInitialStrength(int[] monsters, int[][] boosts) {
        int n = monsters.length;
        long[] bonus = new long[n + 1];
        for (int[] b : boosts) {                 // difference array
            bonus[b[0]] += b[2];
            bonus[b[1] + 1] -= b[2];
        }
        for (int i = 1; i < n; i++) bonus[i] += bonus[i - 1];

        long need = 0;                           // strength needed before monster i
        for (int i = n - 1; i >= 0; i--) {
            if (need > 0) need += monsters[i];
            else need = Math.max(0, monsters[i] - bonus[i]);
        }
        return need;
    }
}
