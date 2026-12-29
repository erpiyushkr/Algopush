class Solution {
public:

    // Helper function for Quickselect
    int partition(vector<int>& nums, int left, int right, int pivotIndex) {
        int pivotValue = nums[pivotIndex];
        swap(nums[pivotIndex], nums[right]); // Move pivot to end
        int storeIndex = left;

        for (int i = left; i < right; i++) {
            if (nums[i] < pivotValue) {
                swap(nums[storeIndex], nums[i]);
                storeIndex++;
            }
        }
        swap(nums[right], nums[storeIndex]); // Move pivot to its final place
        return storeIndex;
    }

    // Quickselect to find kth smallest element
    int quickselect(vector<int>& nums, int left, int right, int k) {
        if (left == right) return nums[left];

        // Random pivot for better average performance
        int pivotIndex = left + rand() % (right - left + 1);
        pivotIndex = partition(nums, left, right, pivotIndex);

        if (k == pivotIndex) {
            return nums[k];
        } else if (k < pivotIndex) {
            return quickselect(nums, left, pivotIndex - 1, k);
        } else {
            return quickselect(nums, pivotIndex + 1, right, k);
        }
    }

    int absDifference(vector<int>& nums, int k) {
        int n = nums.size();

        // Make copies for finding smallest and largest
        vector<int> numsForSmallest = nums;
        vector<int> numsForLargest = nums;

        // Find kth smallest element
        int kthSmallest = quickselect(numsForSmallest, 0, n - 1, k - 1);

        // Find kth largest element (which is (n-k)th smallest)
        int kthLargest = quickselect(numsForLargest, 0, n - 1, n - k);

        // Sum k smallest elements
        int sumSmallest = 0;
        for (int num : nums) {
            if (num < kthSmallest) {
                sumSmallest += num;
            }
        }

        // Count how many elements equal to kthSmallest we need to include
        int countKthSmallest = 0;
        for (int num : nums) {
            if (num == kthSmallest) countKthSmallest++;
        }

        // Add remaining elements equal to kthSmallest to reach k total
        int needed = k;
        for (int num : nums) {
            if (num < kthSmallest) needed--;
        }
        sumSmallest += needed * kthSmallest;

        // Sum k largest elements
        int sumLargest = 0;
        for (int num : nums) {
            if (num > kthLargest) {
                sumLargest += num;
            }
        }

        // Count how many elements equal to kthLargest we need to include
        int countKthLargest = 0;
        for (int num : nums) {
            if (num == kthLargest) countKthLargest++;
        }

        // Add remaining elements equal to kthLargest to reach k total
        needed = k;
        for (int num : nums) {
            if (num > kthLargest) needed--;
        }
        sumLargest += needed * kthLargest;

        return abs(sumLargest - sumSmallest);
    }
};
