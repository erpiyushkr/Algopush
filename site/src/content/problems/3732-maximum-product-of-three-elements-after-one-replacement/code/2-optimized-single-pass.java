class Solution {
    public long maxProduct(int[] nums) {
        int max1 = Integer.MIN_VALUE, max2 = Integer.MIN_VALUE, max3 = Integer.MIN_VALUE;
        int min1 = Integer.MAX_VALUE, min2 = Integer.MAX_VALUE;

        for (int num : nums) {
            // Update three largest
            if (num > max1) {
                max3 = max2;
                max2 = max1;
                max1 = num;
            } else if (num > max2) {
                max3 = max2;
                max2 = num;
            } else if (num > max3) {
                max3 = num;
            }

            // Update two smallest
            if (num < min1) {
                min2 = min1;
                min1 = num;
            } else if (num < min2) {
                min2 = num;
            }
        }

        long maxVal = 100000;
        long minVal = -100000;

        // Consider all possible cases
        long result = Long.MIN_VALUE;

        // Case 1: Replace min1 with maxVal
        result = Math.max(result, maxVal * max1 * max2);

        // Case 2: Replace min1 with minVal
        result = Math.max(result, minVal * max1 * max2);

        // Case 3: Replace max1 with maxVal
        result = Math.max(result, maxVal * min1 * min2);

        // Case 4: Replace max1 with minVal
        result = Math.max(result, minVal * min1 * min2);

        // Keep the smallest and the largest, replace any other element
        result = Math.max(result, minVal * min1 * max1);

        // Case 5: Original combinations without replacement
        result = Math.max(result, (long)max1 * max2 * max3);
        result = Math.max(result, (long)min1 * min2 * max1);

        return result;
    }
}
