class Solution {
    public long maxScore(int[][] events, int[][] transitionCost, int[] decay) {
        int n = events.length;
        long[][] run = new long[3][n + 2];   // run[state][length]
        long[] best = new long[3];
        for (int s = 0; s < 3; s++) best[s] = run[s][1] = events[0][s];
        for (int i = 1; i < n; i++) {
            long[] now = new long[3];
            for (int s = 0; s < 3; s++) {
                int p = (s + 1) % 3, q = (s + 2) % 3;
                long enter = Math.max(best[p] - transitionCost[p][s], best[q] - transitionCost[q][s]);
                now[s] = enter + events[i][s];
                for (int r = i; r >= 1; r--) {
                    run[s][r + 1] = run[s][r] - (long) decay[s] * r + events[i][s];
                    now[s] = Math.max(now[s], run[s][r + 1]);
                }
                run[s][1] = enter + events[i][s];
            }
            best = now;
        }
        return Math.max(best[0], Math.max(best[1], best[2]));
    }
}
