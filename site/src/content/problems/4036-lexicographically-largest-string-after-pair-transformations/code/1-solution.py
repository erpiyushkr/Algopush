class Solution:
    def largestString(self, nums: list[int]) -> list[str]:
        letters = "abcdefghijklmnopqrstuvwxy"
        answer = []
        for x in nums:
            s = "z" * (x >> 25)                # z is worth 2^25
            for bit in range(24, -1, -1):
                if x >> bit & 1:
                    s += letters[bit]
            answer.append(s)
        return answer
