class Solution:
    def checkEqualPartitions(self, nums: List[int], target: int) -> bool:
        n = len(nums)
        primes = [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]
        nprimes = len(primes)

        fact = [[0]*nprimes for _ in range(n)]
        for i in range(n):
            num = nums[i]
            for j in range(nprimes):
                p = primes[j]
                while num % p == 0:
                    fact[i][j] += 1
                    num = num // p

        target_expo = [0]*nprimes
        temp = target
        for j in range(nprimes):
            p = primes[j]
            while temp % p == 0:
                target_expo[j] += 1
                temp = temp // p
        if temp != 1:
            return False

        total_expo = [0]*nprimes
        for i in range(n):
            for j in range(nprimes):
                total_expo[j] += fact[i][j]
        for j in range(nprimes):
            if total_expo[j] != 2 * target_expo[j]:
                return False

        full_mask = 1 << n
        forbidden_mask = 0
        for i in range(n):
            if nums[i] > target:
                forbidden_mask |= (1 << i)

        for mask in range(1, full_mask - 1):
            if mask & forbidden_mask:
                continue

            cur_expo = [0]*nprimes
            exceeded = False
            for i in range(n):
                if mask & (1 << i):
                    for j in range(nprimes):
                        cur_expo[j] += fact[i][j]
                        if cur_expo[j] > target_expo[j]:
                            exceeded = True
                            break
                    if exceeded:
                        break
            if exceeded:
                continue

            valid = True
            for j in range(nprimes):
                if cur_expo[j] != target_expo[j]:
                    valid = False
                    break
            if valid:
                return True

        return False
