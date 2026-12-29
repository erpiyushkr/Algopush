class Solution:
  def minSwaps(self, nums: List[int]) -> int:
    arr = []
    for num in nums:
      s = sum(int(d) for d in str(num))
      arr.append((s, num))

    arr.sort(key=lambda x: (x[0], x[1]))
    pos_map = {num: i for i, (_, num) in enumerate(arr)}

    swaps = 0
    for i in range(len(nums)):
      while pos_map[nums[i]] != i:
        j = pos_map[nums[i]]
        nums[i], nums[j] = nums[j], nums[i]
        swaps += 1
    return swaps
