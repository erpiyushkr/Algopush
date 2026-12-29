class Solution {
    public boolean reorderedPowerOf2(int n) {
        // Create frequency hash for input n
        long hashN = 0;
        int temp = n;
        while (temp != 0) {
            int digit = temp % 10;
            hashN += Math.pow(10, digit);
            temp /= 10;
        }

        // Compare with all powers of 2
        for (int i = 0; i <= 29; i++) {
            long num = 1L << i;
            long hashPower = 0;
            long tempNum = num;
            while (tempNum != 0) {
                int digit = (int)(tempNum % 10);
                hashPower += Math.pow(10, digit);
                tempNum /= 10;
            }
            if (hashN == hashPower) return true;
        }
        return false;
    }
}
