class Solution:
    def zeroFilledSubarray(self, nums: List[int]) -> int:
        result = 0
        current_length = 0

        for num in nums:
            if num == 0:
                current_length += 1
            else:
                if current_length > 0:
                    result += current_length * (current_length + 1) // 2
                    current_length = 0

        # Handle any remaining zeros at the end
        if current_length > 0:
            result += current_length * (current_length + 1) // 2

        return result
