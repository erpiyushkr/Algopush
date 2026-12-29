class Solution {
    public boolean checkPrimeFrequency(int[] nums) {
        // Precompute primes up to 100
        boolean[] isPrime = new boolean[101];
        Arrays.fill(isPrime, true);
        isPrime[0] = isPrime[1] = false;
        for (int i = 2; i * i <= 100; i++) {
            if (isPrime[i]) {
                for (int j = i * i; j <= 100; j += i) {
                    isPrime[j] = false;
                }
            }
        }

        // Count frequencies
        int[] freq = new int[101];
        for (int num : nums) {
            if (num >= 0 && num <= 100) {
                freq[num]++;
            }
        }

        // Check frequencies
        for (int count : freq) {
            if (count > 0 && isPrime[count]) {
                return true;
            }
        }
        return false;
    }
}
