class Solution:
    def reorderedPowerOf2(self, n: int) -> bool:
        # Create frequency hash for input n
        hash_n = 0
        temp = n
        while temp:
            digit = temp % 10
            hash_n += 10 ** digit
            temp //= 10

        # Compare with all powers of 2
        for i in range(30):
            num = 1 << i
            hash_power = 0
            temp_num = num
            while temp_num:
                digit = temp_num % 10
                hash_power += 10 ** digit
                temp_num //= 10

            if hash_n == hash_power:
                return True

        return False
