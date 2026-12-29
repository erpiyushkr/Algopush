class Solution:
    def digit_sum(self, x: int) -> int:
        s = 0
        while x > 0:
            s += x % 10
            x //= 10
        return s

    def minSwaps(self, nums: List[int]) -> int:
        n = len(nums)
        sorted_nums = sorted(
            [(num, i) for i, num in enumerate(nums)],
            key=lambda x: (self.digit_sum(x[0]), x[0])
        )

        visited = [False] * n
        swaps = 0

        for i in range(n):
            if visited[i] or sorted_nums[i][1] == i:
                continue

            cycle_size = 0
            j = i
            while not visited[j]:
                visited[j] = True
                j = sorted_nums[j][1]
                cycle_size += 1

            swaps += (cycle_size - 1)

        return swaps
