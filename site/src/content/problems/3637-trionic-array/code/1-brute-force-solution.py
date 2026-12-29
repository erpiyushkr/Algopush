class Solution:
    def isTrionic(self, nums: List[int]) -> bool:
        n = len(nums)
        if n < 4:
            return False

        for p in range(1, n-2):
            for q in range(p+1, n-1):
                valid = True

                # Check first segment [0, p]
                for i in range(1, p+1):
                    if nums[i] <= nums[i-1]:
                        valid = False
                        break
                if not valid:
                    continue

                # Check second segment [p, q]
                for i in range(p+1, q+1):
                    if nums[i] >= nums[i-1]:
                        valid = False
                        break
                if not valid:
                    continue

                # Check third segment [q, n-1]
                for i in range(q+1, n):
                    if nums[i] <= nums[i-1]:
                        valid = False
                        break
                if valid:
                    return True

        return False
