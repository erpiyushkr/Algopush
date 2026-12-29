import java.util.*;

class Solution {
    public int absDifference(int[] nums, int k) {
        int n = nums.length;

        // Sort the array in non-decreasing order
        Arrays.sort(nums);

        // Calculate sum of k smallest elements (first k)
        int sumSmallest = 0;
        for (int i = 0; i < k; i++) {
            sumSmallest += nums[i];
        }

        // Calculate sum of k largest elements (last k)
        int sumLargest = 0;
        for (int i = n - k; i < n; i++) {
            sumLargest += nums[i];
        }

        // Return absolute difference
        return Math.abs(sumLargest - sumSmallest);
    }
}
