class Solution {
public:
    int absDifference(vector<int>& nums, int k) {
        int n = nums.size();

        // Sort the array in non-decreasing order
        sort(begin(nums), end(nums));

        // Calculate sum of k smallest elements (first k)
        int sumSmallest = accumulate(begin(nums), begin(nums) + k, 0);

        // Calculate sum of k largest elements (last k)
        int sumLargest = accumulate(end(nums) - k, end(nums), 0);

        // Return absolute difference
        return abs(sumLargest - sumSmallest);
    }
};
