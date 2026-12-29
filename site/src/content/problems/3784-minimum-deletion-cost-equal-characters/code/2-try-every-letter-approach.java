class Solution {
    public long minCost(String s, int[] cost) {
        long best = Long.MAX_VALUE;

        for (char keep = 'a'; keep <= 'z'; keep++) {
            long total = 0;
            for (int i = 0; i < s.length(); i++) {
                if (s.charAt(i) != keep) {
                    total += cost[i];  // delete every other letter
                }
            }
            best = Math.min(best, total);
        }

        return best;
    }
}
