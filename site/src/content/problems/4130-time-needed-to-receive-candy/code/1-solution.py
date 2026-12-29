class Solution:
    def candyDistribution(self, numAdults: int, numChildren: int) -> int:
        need = numChildren + 1                         # Bob's place
        by_children = (need + 7) // 8                  # 8 per bag
        by_everyone = (numAdults + need + 11) // 12    # 12 per bag
        return (min(by_children, by_everyone) - 1) * 5
