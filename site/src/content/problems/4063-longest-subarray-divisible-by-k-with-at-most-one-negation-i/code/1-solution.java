class Solution {
    public int longestSubarray(int[] nums, int k) {
        int n = nums.length, best = 0;
        int[] seen = new int[k];          // seen[r] == l: r belongs to this left end
        Arrays.fill(seen, -1);
        for (int l = 0; l < n; l++) {
            int sum = 0;
            for (int r = l; r < n; r++) {
                sum = Math.floorMod(sum + nums[r], k);
                seen[Math.floorMod(2 * nums[r], k)] = l;
                if (sum == 0 || seen[sum] == l) best = Math.max(best, r - l + 1);
            }
        }
        return best;
    }
}
