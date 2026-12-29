import java.util.*;

class Solution {
    public int maxSum(int[] nums) {
        Set<Integer> distinctPositives = new HashSet<>();
        int maxElement = Integer.MIN_VALUE;

        // Process each number in the array
        for (int num : nums) {
            // Update maximum element for negative case
            if (num > maxElement) maxElement = num;

            // Add positive numbers to set
            if (num > 0) {
                distinctPositives.add(num);
            }
        }

        // Calculate sum of distinct positives
        int total = 0;
        for (int num : distinctPositives) {
            total += num;
        }

        // Return sum if positive, else max element
        return total > 0 ? total : maxElement;
    }
}
