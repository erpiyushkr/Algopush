import java.util.*;

class Solution {
    // Merge sort helper to count inversions
    private long mergeAndCount(int[] arr, int left, int mid, int right) {
        int[] temp = new int[right - left + 1];
        int i = left, j = mid + 1, k = 0;
        long inversions = 0;

        while (i <= mid && j <= right) {
            if (arr[i] <= arr[j]) {
                temp[k++] = arr[i++];
            } else {
                temp[k++] = arr[j++];
                inversions += (mid - i + 1);  // Count inversions
            }
        }

        while (i <= mid) temp[k++] = arr[i++];
        while (j <= right) temp[k++] = arr[j++];

        for (int idx = 0; idx < temp.length; idx++) {
            arr[left + idx] = temp[idx];
        }

        return inversions;
    }

    private long mergeSortAndCount(int[] arr, int left, int right) {
        long inversions = 0;
        if (left < right) {
            int mid = left + (right - left) / 2;
            inversions += mergeSortAndCount(arr, left, mid);
            inversions += mergeSortAndCount(arr, mid + 1, right);
            inversions += mergeAndCount(arr, left, mid, right);
        }
        return inversions;
    }

    public int minSwaps(int[] nums) {
        int n = nums.length;
        int evenCount = 0, oddCount = 0;
        List<Integer> evenIndices = new ArrayList<>();
        List<Integer> oddIndices = new ArrayList<>();

        // Count parities and record indices
        for (int i = 0; i < n; i++) {
            if (nums[i] % 2 == 0) {
                evenCount++;
                evenIndices.add(i);
            } else {
                oddCount++;
                oddIndices.add(i);
            }
        }

        // Check feasibility
        if (Math.abs(evenCount - oddCount) > 1) {
            return -1;
        }

        long minSwaps = Long.MAX_VALUE;

        // Pattern 1: Start with even (even-odd-even...)
        if (evenCount >= oddCount) {
            int[] positions = new int[n];
            // Assign even positions: 0, 2, 4,...
            for (int j = 0; j < evenIndices.size(); j++) {
                positions[evenIndices.get(j)] = 2 * j;
            }
            // Assign odd positions: 1, 3, 5,...
            for (int j = 0; j < oddIndices.size(); j++) {
                positions[oddIndices.get(j)] = 2 * j + 1;
            }
            minSwaps = Math.min(minSwaps, mergeSortAndCount(positions, 0, n-1));
        }

        // Pattern 2: Start with odd (odd-even-odd...)
        if (oddCount >= evenCount) {
            int[] positions = new int[n];
            // Assign odd positions: 0, 2, 4,...
            for (int j = 0; j < oddIndices.size(); j++) {
                positions[oddIndices.get(j)] = 2 * j;
            }
            // Assign even positions: 1, 3, 5,...
            for (int j = 0; j < evenIndices.size(); j++) {
                positions[evenIndices.get(j)] = 2 * j + 1;
            }
            minSwaps = Math.min(minSwaps, mergeSortAndCount(positions, 0, n-1));
        }

        return (int) minSwaps;
    }
}
