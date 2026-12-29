class Solution {
    public boolean isTrionic(int[] nums) {
        int n = nums.length;
        int i = 0;

        // Strictly increasing to peak p
        while (i+1 < n && nums[i] < nums[i+1]) {
            i++;
        }

        // Check valid p (must have increased at least once)
        if (i == 0 || i >= n-2) {
            return false;
        }
        int p = i;

        // Strictly decreasing to valley q
        while (i+1 < n && nums[i] > nums[i+1]) {
            i++;
        }

        // Check valid q (must have decreased at least once)
        if (i == p || i >= n-1) {
            return false;
        }
        int q = i;

        // Strictly increasing to the end
        while (i+1 < n && nums[i] < nums[i+1]) {
            i++;
        }

        // Must reach the last element
        return i == n-1;
    }
}
