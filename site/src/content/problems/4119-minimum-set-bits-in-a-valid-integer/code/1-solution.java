class Solution {
    public int minSetBits(int[] nums, int k) {
        final int B = 17, ALL = (1 << B) - 1;
        boolean[] bad = new boolean[1 << B];
        int[] missing = new int[B];                    // last index without this bit
        Arrays.fill(missing, -1);
        for (int i = 0; i < nums.length; i++) {
            int x = 0;
            for (int b = 0; b < B; b++) {
                if ((nums[i] >> b & 1) == 0) missing[b] = i;
                if (missing[b] <= i - k) x |= 1 << b;  // set in the whole window
            }
            if (i >= k - 1) bad[x] = true;
        }
        for (int b = 0; b < B; b++)
            for (int m = 0; m <= ALL; m++)
                if ((m >> b & 1) == 1) bad[m] |= bad[m ^ (1 << b)];
        int best = B + 1;
        for (int y = 1; y <= ALL; y++)
            if (!bad[ALL ^ y]) best = Math.min(best, Integer.bitCount(y));
        return best > B ? -1 : best;
    }
}
