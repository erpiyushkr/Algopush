class Solution:
  def triangleType(self, nums: List[int]) -> str:
    unique = len(set(nums))
    a, b, c = nums

    if a + b <= c or b + c <= a or c + a <= b:
      return "none"

    if unique == 1: return "equilateral"
    if unique == 2: return "isosceles"
    return "scalene"
