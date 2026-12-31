class Solution {
    public int minOperations(int[] nums) {
        final int INF = 1_000_000_000;
        int n = nums.length, V = n, best = INF;
        if (n < 3) return -1;
        for (int x : nums) V = Math.max(V, x + n);
        int[][] up = new int[n][V + 1];
        for (int i = 0; i < n; i++) {
            Arrays.fill(up[i], INF);
            int below = i == 0 ? 0 : INF;                    // cheapest part that ends below v
            for (int v = 1; v <= V; v++) {
                if (below < INF) up[i][v] = below + Math.abs(nums[i] - v);
                if (i > 0) below = Math.min(below, up[i - 1][v]);
            }
        }
        int[] down = new int[V + 1];                         // falling part right of i
        for (int i = n - 1; i >= 1; i--) {
            int[] next = new int[V + 1];
            Arrays.fill(next, INF);
            int below = i == n - 1 ? 0 : INF;
            for (int v = 1; v <= V; v++) {
                if (below < INF) {
                    if (i < n - 1 && up[i][v] < INF) best = Math.min(best, up[i][v] + below);
                    next[v] = below + Math.abs(nums[i] - v);
                }
                if (i < n - 1) below = Math.min(below, down[v]);
            }
            down = next;
        }
        return best;
    }
}
