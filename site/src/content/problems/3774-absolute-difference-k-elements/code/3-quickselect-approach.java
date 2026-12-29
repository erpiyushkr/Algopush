import java.util.*;

class Solution {

    private int partition(int[] nums, int left, int right, int pivotIndex) {
        int pivotValue = nums[pivotIndex];
        // Move pivot to end
        int temp = nums[pivotIndex];
        nums[pivotIndex] = nums[right];
        nums[right] = temp;

        int storeIndex = left;

        for (int i = left; i < right; i++) {
            if (nums[i] < pivotValue) {
                temp = nums[storeIndex];
                nums[storeIndex] = nums[i];
                nums[i] = temp;
                storeIndex++;
            }
        }

        // Move pivot to its final place
        temp = nums[right];
        nums[right] = nums[storeIndex];
        nums[storeIndex] = temp;

        return storeIndex;
    }

    private int quickselect(int[] nums, int left, int right, int k) {
        if (left == right) return nums[left];

        Random random = new Random();
        int pivotIndex = left + random.nextInt(right - left + 1);
        pivotIndex = partition(nums, left, right, pivotIndex);

        if (k == pivotIndex) {
            return nums[k];
        } else if (k < pivotIndex) {
            return quickselect(nums, left, pivotIndex - 1, k);
        } else {
            return quickselect(nums, pivotIndex + 1, right, k);
        }
    }

    public int absDifference(int[] nums, int k) {
        int n = nums.length;

        // Make copies for finding smallest and largest
        int[] numsForSmallest = nums.clone();
        int[] numsForLargest = nums.clone();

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

        return Math.abs(sumLargest - sumSmallest);
    }
}
