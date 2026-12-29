class Solution {
    public long rob(int[] nums, int[] colors) {
        long take = 0, skip = 0;                   // last house robbed or not
        for (int i = 0; i < nums.length; i++) {
            long best = Math.max(take, skip);
            boolean same = i > 0 && colors[i] == colors[i - 1];
            take = (same ? skip : best) + nums[i];
            skip = best;
        }
        return Math.max(take, skip);
    }
}
