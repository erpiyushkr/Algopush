class Solution {
    public int minOperations(int[] nums, int sum) {
        int[] cost = new int[sum + 1];
        Arrays.fill(cost, 1_000_000_000);
        cost[0] = 0;
        for (int x : nums) {
            int[] next = cost.clone();
            for (int v = x, p = 0; v > 0; v /= 2, p++) use(cost, next, v, p);
            for (int v = 2 * x, p = 1; v <= sum; v *= 2, p++) use(cost, next, v, p);
            cost = next;
        }
        return cost[sum] >= 1_000_000_000 ? -1 : cost[sum];
    }

    private void use(int[] cost, int[] next, int v, int price) {
        for (int s = v; s < cost.length; s++)
            next[s] = Math.min(next[s], cost[s - v] + price);
    }
}
