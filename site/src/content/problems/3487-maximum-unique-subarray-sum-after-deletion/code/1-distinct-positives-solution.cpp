class Solution {
public:
    int maxSum(vector<int>& nums) {
        unordered_set<int> distinctPositives;
        int maxElement = INT_MIN;

        // Collect distinct positives and track maximum element
        for (int num : nums) {
            // Update max element for negative case handling
            if (num > maxElement) maxElement = num;

            // Add positive numbers to set
            if (num > 0) {
                distinctPositives.insert(num);
            }
        }

        // Calculate sum of distinct positives
        int total = 0;
        for (int num : distinctPositives) {
            total += num;
        }

        // Return sum if positive, else return max element
        return total > 0 ? total : maxElement;
    }
};
