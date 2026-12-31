class Solution {
    public int maxDigitRange(int[] nums) {
        int best = -1, sum = 0;
        for (int x : nums) {
            int large = 0, small = 9;
            for (int y = x; y > 0; y /= 10) {
                large = Math.max(large, y % 10);
                small = Math.min(small, y % 10);
            }
            int range = large - small;
            if (range > best) {
                best = range;
                sum = 0;                               // the old sum is worthless
            }
            if (range == best) sum += x;
        }
        return sum;
    }
}
