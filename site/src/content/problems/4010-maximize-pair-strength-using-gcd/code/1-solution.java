class Solution {
    public long maxPairStrength(int[] nums) {
        long best = 0;
        for (int i = 0; i < nums.length; i++)
            for (int j = i + 1; j < nums.length; j++) {
                int g = gcd(nums[i], nums[j]);
                best = Math.max(best, (long) (nums[i] / g) * (nums[j] / g));
            }
        return best;
    }

    private int gcd(int a, int b) {
        while (b != 0) {
            int rest = a % b;
            a = b;
            b = rest;
        }
        return a;
    }
}
