class Solution:
    def minAdjacentSwaps(self, nums: list[int], a: int, b: int) -> int:
        swaps = mid = high = 0
        for x in nums:
            if x < a:
                swaps += mid + high              # must pass all of them
            elif x <= b:
                swaps += high
                mid += 1
            else:
                high += 1
        return swaps % (10 ** 9 + 7)
