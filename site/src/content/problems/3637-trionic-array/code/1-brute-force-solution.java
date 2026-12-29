class Solution {
    public boolean isTrionic(int[] nums) {
        int n = nums.length;
        if (n < 4) return false;

        for (int p = 1; p <= n-3; p++) {
            for (int q = p+1; q <= n-2; q++) {
                // Check first segment [0, p]
                boolean valid = true;
                for (int i = 1; i <= p; i++) {
                    if (nums[i] <= nums[i-1]) {
                        valid = false;
                        break;
                    }
                }
                if (!valid) continue;

                // Check second segment [p, q]
                for (int i = p+1; i <= q; i++) {
                    if (nums[i] >= nums[i-1]) {
                        valid = false;
                        break;
                    }
                }
                if (!valid) continue;

                // Check third segment [q, n-1]
                for (int i = q+1; i < n; i++) {
                    if (nums[i] <= nums[i-1]) {
                        valid = false;
                        break;
                    }
                }
                if (valid) return true;
            }
        }
        return false;
    }
}
