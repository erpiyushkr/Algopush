class Solution {
public:
    bool reorderedPowerOf2(int n) {
        // Create frequency hash for input n
        long hashN = 0;
        while (n) {
            hashN += pow(10, n % 10);
            n /= 10;
        }

        // Compare with all powers of 2
        for (int i = 0; i <= 29; i++) {
            long num = 1L << i;
            long hashPower = 0;
            while (num) {
                hashPower += pow(10, num % 10);
                num /= 10;
            }
            if (hashN == hashPower) return true;
        }
        return false;
    }
};
