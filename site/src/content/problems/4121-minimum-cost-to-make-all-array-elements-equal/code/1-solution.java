class Solution {
    public long minCost(int[] nums) {
        int n = nums.length;
        long best = Long.MAX_VALUE;
        for (int l = 0; l < n; ) {
            int r = l;
            while (r + 1 < n && nums[r + 1] == nums[l]) r++;

            boolean onlyFirst = r == 0, onlyLast = l == n - 1;
            if (!onlyFirst && !onlyLast) {
                best = Math.min(best, (long) nums[l] * (l + n - 1 - r));
            }
            l = r + 1;
        }
        return best;
    }
}
