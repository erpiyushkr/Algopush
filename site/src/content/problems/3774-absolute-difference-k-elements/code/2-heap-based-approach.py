import heapq

class Solution:
    def absDifference(self, nums: list[int], k: int) -> int:
        # Max-heap for k smallest elements (we use min-heap with negative values)
        max_heap = []  # Will store negatives to simulate max-heap

        # Min-heap for k largest elements
        min_heap = []

        for num in nums:
            # Process for k smallest (using negative to simulate max-heap)
            heapq.heappush(max_heap, -num)
            if len(max_heap) > k:
                heapq.heappop(max_heap)  # Remove the largest (most negative when negated)

            # Process for k largest (standard min-heap)
            heapq.heappush(min_heap, num)
            if len(min_heap) > k:
                heapq.heappop(min_heap)  # Remove the smallest

        # Calculate sum of k smallest elements (negate back from max-heap)
        sum_smallest = sum(-x for x in max_heap)

        # Calculate sum of k largest elements from min-heap
        sum_largest = sum(min_heap)

        return abs(sum_largest - sum_smallest)
