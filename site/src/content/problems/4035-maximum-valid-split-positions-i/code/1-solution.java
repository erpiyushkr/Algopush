class Solution {
    public int maxValidSplits(int[] nums) {
        int best = 0;
        for (int r = -1; r < nums.length; r++) best = Math.max(best, score(nums, r));
        return best;
    }

    // removed == -1 keeps every element
    private int score(int[] nums, int removed) {
        int m = 0, g = 0;
        int[] a = new int[nums.length];
        for (int i = 0; i < nums.length; i++) {
            if (i == removed) continue;
            a[m++] = nums[i];
            g = gcd(g, nums[i]);
        }
        int p = 0, q = m - 1;
        for (int cur = a[p]; cur != g; ) cur = gcd(cur, a[++p]);
        for (int cur = a[q]; cur != g; ) cur = gcd(cur, a[--q]);
        return Math.max(0, q - p);
    }

    private int gcd(int a, int b) {
        return b == 0 ? a : gcd(b, a % b);
    }
}
