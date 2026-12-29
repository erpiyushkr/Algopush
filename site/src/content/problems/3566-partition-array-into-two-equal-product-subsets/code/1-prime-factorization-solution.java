class Solution {
    public boolean checkEqualPartitions(int[] nums, long target) {
        int n = nums.length;
        int[] primes = {2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97};
        int nprimes = primes.length;

        int[][] fact = new int[n][nprimes];
        for (int i = 0; i < n; i++) {
            int num = nums[i];
            for (int j = 0; j < nprimes; j++) {
                int p = primes[j];
                while (num % p == 0) {
                    fact[i][j]++;
                    num /= p;
                }
            }
        }

        int[] target_expo = new int[nprimes];
        long temp = target;
        for (int j = 0; j < nprimes; j++) {
            int p = primes[j];
            while (temp % p == 0) {
                target_expo[j]++;
                temp /= p;
            }
        }
        if (temp != 1) {
            return false;
        }

        int[] total_expo = new int[nprimes];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < nprimes; j++) {
                total_expo[j] += fact[i][j];
            }
        }
        for (int j = 0; j < nprimes; j++) {
            if (total_expo[j] != 2 * target_expo[j]) {
                return false;
            }
        }

        int full_mask = (1 << n);
        int forbidden_mask = 0;
        for (int i = 0; i < n; i++) {
            if (nums[i] > target) {
                forbidden_mask |= (1 << i);
            }
        }

        for (int mask = 1; mask < full_mask - 1; mask++) {
            if ((mask & forbidden_mask) != 0) {
                continue;
            }

            int[] cur_expo = new int[nprimes];
            boolean exceeded = false;
            for (int i = 0; i < n; i++) {
                if ((mask & (1 << i)) != 0) {
                    for (int j = 0; j < nprimes; j++) {
                        cur_expo[j] += fact[i][j];
                        if (cur_expo[j] > target_expo[j]) {
                            exceeded = true;
                            break;
                        }
                    }
                    if (exceeded) break;
                }
            }
            if (exceeded) continue;

            boolean valid = true;
            for (int j = 0; j < nprimes; j++) {
                if (cur_expo[j] != target_expo[j]) {
                    valid = false;
                    break;
                }
            }
            if (valid) {
                return true;
            }
        }

        return false;
    }
}
