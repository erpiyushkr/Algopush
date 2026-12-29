class Solution:
    def minOperations(self, nums: List[int]) -> int:
        open_values = []  # strictly increasing values
        operations = 0

        for num in nums:
            # A smaller number ends every larger open value
            while open_values and open_values[-1] > num:
                open_values.pop()
            if num == 0:
                continue
            # An equal value on top is covered by the same operation
            if not open_values or open_values[-1] < num:
                open_values.append(num)
                operations += 1

        return operations
