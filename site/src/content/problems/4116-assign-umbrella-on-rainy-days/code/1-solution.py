class Solution:
    def assignUmbrella(self, rain: list[int]) -> list[str]:
        answer = []
        alice = bob = 0
        for today, tomorrow in zip(rain, rain[1:] + [0]):
            if not today:
                answer.append("None")
            elif tomorrow and alice <= bob:
                answer.append("Alice")
                alice += 1
            else:
                answer.append("Bob")
                bob += 1
        return answer
