class Solution:
    def compareBitonicSums(self, nums: list[int]) -> int:
        peak = nums.index(max(nums))
        rising = sum(nums[:peak + 1])
        falling = sum(nums[peak:])
        if rising == falling:
            return -1
        return 0 if rising > falling else 1
