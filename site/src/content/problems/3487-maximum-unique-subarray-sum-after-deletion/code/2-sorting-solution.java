import java.util.*;

class Solution {
    public int maxSum(int[] nums) {
        Arrays.sort(nums);
        int n = nums.length;
        int total = nums[n - 1];  // keep at least the largest element

        for (int i = n - 2; i >= 0 && nums[i] > 0; i--) {
            if (nums[i] != nums[i + 1]) {
                total += nums[i];
            }
        }

        return total;
    }
}
