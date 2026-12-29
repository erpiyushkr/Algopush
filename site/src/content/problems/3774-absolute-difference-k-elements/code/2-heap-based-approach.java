import java.util.*;

class Solution {
    public int absDifference(int[] nums, int k) {
        // Max-heap for k smallest elements (we want to keep smallest, so remove largest)
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());

        // Min-heap for k largest elements (we want to keep largest, so remove smallest)
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();

        for (int num : nums) {
            // Process for k smallest (max-heap)
            maxHeap.offer(num);
            if (maxHeap.size() > k) {
                maxHeap.poll(); // Remove the largest (root of max-heap)
            }

            // Process for k largest (min-heap)
            minHeap.offer(num);
            if (minHeap.size() > k) {
                minHeap.poll(); // Remove the smallest (root of min-heap)
            }
        }

        // Calculate sum of k smallest elements from max-heap
        int sumSmallest = 0;
        while (!maxHeap.isEmpty()) {
            sumSmallest += maxHeap.poll();
        }

        // Calculate sum of k largest elements from min-heap
        int sumLargest = 0;
        while (!minHeap.isEmpty()) {
            sumLargest += minHeap.poll();
        }

        return Math.abs(sumLargest - sumSmallest);
    }
}
