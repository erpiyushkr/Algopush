class Solution {
public:
    long long maxProduct(vector<int>& nums) {
        int max1 = INT_MIN, max2 = INT_MIN, max3 = INT_MIN;
        int min1 = INT_MAX, min2 = INT_MAX;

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

        long long maxVal = 100000;
        long long minVal = -100000;

        // Consider all possible cases
        long long result = LLONG_MIN;

        // Case 1: Replace min1 with maxVal
        result = max(result, maxVal * max1 * max2);

        // Case 2: Replace min1 with minVal
        result = max(result, minVal * max1 * max2);

        // Case 3: Replace max1 with maxVal
        result = max(result, maxVal * min1 * min2);

        // Case 4: Replace max1 with minVal
        result = max(result, minVal * min1 * min2);

        // Keep the smallest and the largest, replace any other element
        result = max(result, minVal * min1 * max1);

        // Case 5: Original combinations without replacement
        result = max(result, (long long)max1 * max2 * max3);
        result = max(result, (long long)min1 * min2 * max1);

        return result;
    }
};
