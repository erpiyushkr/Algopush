class Solution {
    public int maxEqualAdjacentPairs(int[] nums) {
        int equal = 0, best = 0;
        Map<Long, Integer> count = new HashMap<>();
        for (int i = 1; i < nums.length; i++) {
            long a = Math.min(nums[i - 1], nums[i]);
            long b = Math.max(nums[i - 1], nums[i]);
            if (a == b) equal++;
            else best = Math.max(best, count.merge(a << 32 | b, 1, Integer::sum));
        }
        return equal + best;
    }
}
