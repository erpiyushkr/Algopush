import java.util.*;

class Solution {
    public long maxProduct(int[] nums) {
        int n = nums.length;
        Arrays.sort(nums);

        long maxVal = 100000;
        long minVal = -100000;

        // Case 1: Replace smallest element with max value
        long case1 = maxVal * nums[n-1] * nums[n-2];

        // Case 2: Replace largest element with max value
        long case2 = maxVal * nums[0] * nums[1];

        // Case 3: Replace middle element with max value
        long case3 = maxVal * nums[0] * nums[n-1];

        // Case 4: Replace smallest element with min value
        long case4 = minVal * nums[n-1] * nums[n-2];

        // Case 5: Replace largest element with min value
        long case5 = minVal * nums[0] * nums[1];

        // Case 8: Replace a middle element with min value (smallest and largest have opposite signs)
        long case8 = minVal * nums[0] * nums[n-1];

        // Case 6: Original maximum triple product without replacement
        long case6 = (long)nums[n-1] * nums[n-2] * nums[n-3];
        long case7 = (long)nums[0] * nums[1] * nums[n-1];

        // Return maximum of all cases
        return Math.max(Math.max(Math.max(case1, case2), Math.max(case3, case4)),
                      Math.max(Math.max(case5, case6), Math.max(case7, case8)));
    }
}
