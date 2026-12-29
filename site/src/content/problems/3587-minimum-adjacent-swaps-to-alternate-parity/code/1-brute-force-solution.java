import java.util.*;

class Solution {
    public int minSwaps(int[] nums) {
        int n = nums.length;
        int evenCount = 0, oddCount = 0;
        for (int num : nums) {
            if (num % 2 == 0) evenCount++;
            else oddCount++;
        }

        if (Math.abs(evenCount - oddCount) > 1) return -1;

        int[] indices = new int[n];
        for (int i = 0; i < n; i++) indices[i] = i;

        int minSwaps = Integer.MAX_VALUE;
        do {
            // Check if permutation has alternating parity
            boolean valid = true;
            for (int i = 1; i < n; i++) {
                int a = nums[indices[i-1]];
                int b = nums[indices[i]];
                if (a % 2 == b % 2) {
                    valid = false;
                    break;
                }
            }
            if (!valid) continue;

            // Calculate adjacent swaps to achieve this permutation
            int[] arr = indices.clone();
            int swaps = 0;
            for (int i = 0; i < n; i++) {
                for (int j = 0; j < n - 1 - i; j++) {
                    if (arr[j] > arr[j+1]) {
                        int temp = arr[j];
                        arr[j] = arr[j+1];
                        arr[j+1] = temp;
                        swaps++;
                    }
                }
            }
            minSwaps = Math.min(minSwaps, swaps);
        } while (nextPermutation(indices));

        return (minSwaps == Integer.MAX_VALUE) ? -1 : minSwaps;
    }

    // Helper function to generate next permutation
    private boolean nextPermutation(int[] array) {
        int i = array.length - 1;
        while (i > 0 && array[i-1] >= array[i]) i--;
        if (i <= 0) return false;

        int j = array.length - 1;
        while (array[j] <= array[i-1]) j--;

        int temp = array[i-1];
        array[i-1] = array[j];
        array[j] = temp;

        j = array.length - 1;
        while (i < j) {
            temp = array[i];
            array[i] = array[j];
            array[j] = temp;
            i++;
            j--;
        }
        return true;
    }
}
