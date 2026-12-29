import java.math.BigInteger;

class Solution {
    public int longestMirrorSubsequence(int[] nums) {
        int n = nums.length, half = n / 2;
        BigInteger[][] left = new BigInteger[n + 1][half + 1];
        BigInteger[][] right = new BigInteger[n + 1][half + 1];
        Arrays.fill(left[0], BigInteger.ZERO);
        Arrays.fill(right[n], BigInteger.ZERO);
        left[0][0] = right[n][0] = BigInteger.ONE;

        for (int m = 0; m < n; m++) {
            for (int c = 0; c <= half; c++) {
                left[m + 1][c] = left[m][c];
                if (c > 0) {
                    left[m + 1][c] = left[m + 1][c].or(left[m][c - 1].shiftLeft(nums[m] + 20));
                }
            }
        }
        for (int m = n - 1; m >= 0; m--) {
            for (int c = 0; c <= half; c++) {
                right[m][c] = right[m + 1][c];
                if (c > 0) {
                    right[m][c] = right[m][c].or(right[m + 1][c - 1].shiftLeft(nums[m] + 20));
                }
            }
        }

        int best = 1;
        for (int m = 0; m < n; m++) {
            for (int c = 1; c <= half; c++) {
                if (left[m][c].and(right[m][c]).signum() != 0) best = Math.max(best, 2 * c);
                if (left[m][c].and(right[m + 1][c]).signum() != 0) best = Math.max(best, 2 * c + 1);
            }
        }
        return best;
    }
}
