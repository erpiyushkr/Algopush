class Solution:
    def minSum(self, nums1: List[int], nums2: List[int]) -> int:
        sum1, zero1 = 0, 0
        sum2, zero2 = 0, 0

        for num in nums1:
            if num == 0:
                zero1 += 1
            sum1 += num

        for num in nums2:
            if num == 0:
                zero2 += 1
            sum2 += num

        base1 = sum1 + zero1
        base2 = sum2 + zero2

        if zero1 == 0 and base1 < base2:
            return -1
        if zero2 == 0 and base2 < base1:
            return -1

        if zero1 == 0 and zero2 == 0:
            return sum1 if sum1 == sum2 else -1

        return max(base1, base2)
