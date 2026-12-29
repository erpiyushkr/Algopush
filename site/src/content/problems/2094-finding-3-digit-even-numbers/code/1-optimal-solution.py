class Solution:
    def findEvenNumbers(self, digits: List[int]) -> List[int]:
        freq = Counter(digits)
        res = []

        for num in range(100, 999, 2):
            temp = defaultdict(int)
            n = num
            temp[n%10] += 1
            n //= 10
            temp[n%10] += 1
            n //= 10
            temp[n%10] += 1

            if temp[0] > freq.get(0, 0):
                continue

            valid = True
            for d in temp:
                if d == 0:
                    continue
                if temp[d] > freq.get(d, 0):
                    valid = False
                    break

            if valid:
                res.append(num)

        return res
