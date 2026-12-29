class Solution {
    private static final int M = 100000;
    private static final int[] SPF = new int[M + 1];   // smallest prime factor
    static {
        for (int p = 2; p <= M; p++) {
            if (SPF[p] != 0) continue;
            for (int q = p; q <= M; q += p) {
                if (SPF[q] == 0) SPF[q] = p;
            }
        }
    }

    private int distinct;

    public int longestSubarray(int[] nums, int k) {
        int[] count = new int[M + 1];
        int left = 0, best = 0;
        distinct = 0;
        for (int right = 0; right < nums.length; right++) {
            change(count, nums[right], 1);
            while (distinct > k) change(count, nums[left++], -1);
            best = Math.max(best, right - left + 1);
        }
        return best;
    }

    private void change(int[] count, int x, int delta) {
        while (x > 1) {
            int p = SPF[x];
            if (delta == 1 && count[p] == 0) distinct++;
            count[p] += delta;
            if (delta == -1 && count[p] == 0) distinct--;
            while (x % p == 0) x /= p;              // use each prime once
        }
    }
}
