class Solution:
    def minSwaps(self, nums: List[int]) -> int:
        n = len(nums)
        even_count = 0
        even_indices = []
        odd_indices = []

        # Count parities and record indices
        for i, num in enumerate(nums):
            if num % 2 == 0:
                even_count += 1
                even_indices.append(i)
            else:
                odd_indices.append(i)

        odd_count = n - even_count

        # Check feasibility
        if abs(even_count - odd_count) > 1:
            return -1

        def merge_sort_count(arr):
            if len(arr) <= 1:
                return 0

            mid = len(arr) // 2
            left_arr = arr[:mid]
            right_arr = arr[mid:]
            inversions = merge_sort_count(left_arr) + merge_sort_count(right_arr)

            i = j = k = 0
            while i < len(left_arr) and j < len(right_arr):
                if left_arr[i] <= right_arr[j]:
                    arr[k] = left_arr[i]
                    i += 1
                else:
                    arr[k] = right_arr[j]
                    j += 1
                    inversions += len(left_arr) - i
                k += 1

            while i < len(left_arr):
                arr[k] = left_arr[i]
                i += 1
                k += 1

            while j < len(right_arr):
                arr[k] = right_arr[j]
                j += 1
                k += 1

            return inversions

        min_swaps = float('inf')

        # Pattern 1: Start with even (even-odd-even...)
        if even_count >= odd_count:
            positions = [0] * n
            # Assign even positions: 0, 2, 4,...
            for j, idx in enumerate(even_indices):
                positions[idx] = 2 * j
            # Assign odd positions: 1, 3, 5,...
            for j, idx in enumerate(odd_indices):
                positions[idx] = 2 * j + 1

            count = merge_sort_count(positions.copy())  # Use copy to preserve original
            min_swaps = min(min_swaps, count)

        # Pattern 2: Start with odd (odd-even-odd...)
        if odd_count >= even_count:
            positions = [0] * n
            # Assign odd positions: 0, 2, 4,...
            for j, idx in enumerate(odd_indices):
                positions[idx] = 2 * j
            # Assign even positions: 1, 3, 5,...
            for j, idx in enumerate(even_indices):
                positions[idx] = 2 * j + 1

            count = merge_sort_count(positions.copy())
            min_swaps = min(min_swaps, count)

        return min_swaps
