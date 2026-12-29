class Solution {
public:
    int absDifference(vector<int>& nums, int k) {
        // Max-heap for k smallest elements (we want to keep smallest, so remove largest)
        priority_queue<int> maxHeap; // default is max-heap

        // Min-heap for k largest elements (we want to keep largest, so remove smallest)
        priority_queue<int, vector<int>, greater<int>> minHeap;

        for (int num : nums) {
            // Process for k smallest (max-heap)
            maxHeap.push(num);
            if (maxHeap.size() > k) {
                maxHeap.pop(); // Remove the largest (root of max-heap)
            }

            // Process for k largest (min-heap)
            minHeap.push(num);
            if (minHeap.size() > k) {
                minHeap.pop(); // Remove the smallest (root of min-heap)
            }
        }

        // Calculate sum of k smallest elements from max-heap
        int sumSmallest = 0;
        while (!maxHeap.empty()) {
            sumSmallest += maxHeap.top();
            maxHeap.pop();
        }

        // Calculate sum of k largest elements from min-heap
        int sumLargest = 0;
        while (!minHeap.empty()) {
            sumLargest += minHeap.top();
            minHeap.pop();
        }

        return abs(sumLargest - sumSmallest);
    }
};
