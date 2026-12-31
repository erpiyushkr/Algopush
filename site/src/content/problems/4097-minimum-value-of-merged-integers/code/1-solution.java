class Solution {
    public int minMergedInteger(int[] nums) {
        int best = Integer.MAX_VALUE;
        for (int i = 0; i < nums.length; i += 2) {
            int shift = 1;
            while (shift <= nums[i + 1]) shift *= 10;   // one zero per digit
            best = Math.min(best, nums[i] * shift + nums[i + 1]);
        }
        return best;
    }
}
