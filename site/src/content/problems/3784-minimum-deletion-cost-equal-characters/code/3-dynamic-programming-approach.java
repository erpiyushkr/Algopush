class Solution {
    public long minCost(String s, int[] cost) {
        int n = s.length();

        // dp[ch] = minimum cost to make all characters equal to character 'a' + ch
        long[] dp = new long[26];
        // Before any character is read, every target costs 0 (Java arrays start at 0)

        for (int i = 0; i < n; i++) {
            int currentChar = s.charAt(i) - 'a';
            long[] newDp = new long[26];
            Arrays.fill(newDp, Long.MAX_VALUE);

            for (int ch = 0; ch < 26; ch++) {
                if (dp[ch] == Long.MAX_VALUE) continue;

                if (ch == currentChar) {
                    // Current character matches target, keep it (no cost)
                    newDp[ch] = Math.min(newDp[ch], dp[ch]);
                } else {
                    // Current character doesn't match, delete it
                    newDp[ch] = Math.min(newDp[ch], dp[ch] + cost[i]);
                }
            }

            dp = newDp;
        }

        // Find minimum cost among all possible target characters
        long minCost = Long.MAX_VALUE;
        for (int ch = 0; ch < 26; ch++) {
            minCost = Math.min(minCost, dp[ch]);
        }

        return minCost;
    }
}
