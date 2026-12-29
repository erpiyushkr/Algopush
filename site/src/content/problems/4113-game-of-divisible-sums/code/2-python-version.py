class Solution:
    def maxDifference(self, nums: list[int]) -> int:
        def play(i: int, turn: int) -> tuple[int, int]:
            if i == len(nums):
                return (0, 0)
            results = []
            for size in (1, 2):
                if i + size <= len(nums):
                    total = sum(nums[i:i + size])
                    following = 1 - turn if total % 3 == 0 else turn
                    scores = list(play(i + size, following))
                    scores[turn] += total
                    results.append(tuple(scores))
            return max(results, key=lambda s: s[turn])

        alice, bob = play(0, 0)
        return alice - bob
