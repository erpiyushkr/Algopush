class Solution {
    public int minOperations(int[] nums) {
        int n = nums.length, p = 0;
        boolean rising = true, falling = true;
        for (int i = 0; i < n; i++) {
            int a = nums[i], b = nums[(i + 1) % n];
            if (a == 0) p = i;
            if (b != (a + 1) % n) rising = false;
            if (a != (b + 1) % n) falling = false;
        }
        int best = Integer.MAX_VALUE;
        if (rising) best = Math.min(p, n - p + 2);                     // 0 or 2 reversals
        if (falling) best = Math.min(best, Math.min(n - p, (p + 1) % n + 1));   // 1 reversal
        return best == Integer.MAX_VALUE ? -1 : best;
    }
}
