from itertools import permutations

class Solution:
    def minSwaps(self, nums: List[int]) -> int:
        n = len(nums)
        even_count = sum(1 for num in nums if num % 2 == 0)
        odd_count = n - even_count

        if abs(even_count - odd_count) > 1:
            return -1

        min_swaps = float('inf')
        indices = list(range(n))

        for perm in permutations(indices):
            # Check if permutation has alternating parity
            valid = True
            for i in range(1, n):
                a = nums[perm[i-1]]
                b = nums[perm[i]]
                if (a % 2) == (b % 2):
                    valid = False
                    break

            if not valid:
                continue

            # Calculate adjacent swaps using bubble sort
            arr = list(perm)
            swaps = 0
            for i in range(n):
                for j in range(n-1-i):
                    if arr[j] > arr[j+1]:
                        arr[j], arr[j+1] = arr[j+1], arr[j]
                        swaps += 1
            min_swaps = min(min_swaps, swaps)

        return min_swaps if min_swaps != float('inf') else -1
