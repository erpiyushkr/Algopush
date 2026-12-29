class Solution {
    public int minOperations(String s) {
        int n = s.length(), best = Integer.MAX_VALUE;
        char[] t = (s + s).toCharArray();          // rotation r is t[r .. r + n - 1]
        for (int r = 0; r < n; r++) {
            int cost = r;
            for (int i = r, j = r + n - 1; i < j && cost < best; i++, j--) {
                int d = Math.abs(t[i] - t[j]);
                cost += Math.min(d, 26 - d);
            }
            best = Math.min(best, cost);
        }
        return best;
    }
}
