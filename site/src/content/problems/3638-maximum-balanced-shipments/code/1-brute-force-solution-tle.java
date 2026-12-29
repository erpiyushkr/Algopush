class Solution {
    private int[] dp;
    private int[] weights;

    public int maxBalancedShipments(int[] weights) {
        this.weights = weights;
        dp = new int[weights.length];
        Arrays.fill(dp, -1);
        return dfs(0);
    }

    private int dfs(int start) {
        if (start >= weights.length) return 0;
        if (dp[start] != -1) return dp[start];

        int maxCount = 0;
        int currentMax = Integer.MIN_VALUE;

        for (int end = start; end < weights.length; end++) {
            currentMax = Math.max(currentMax, weights[end]);

            if (end > start && weights[end] < currentMax) {
                maxCount = Math.max(maxCount, 1 + dfs(end + 1));
            }

            maxCount = Math.max(maxCount, dfs(start + 1));
        }

        dp[start] = maxCount;
        return maxCount;
    }
}
