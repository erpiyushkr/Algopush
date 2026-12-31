class Solution {
    public long minArraySum(int[] nums) {
        int M = 0;
        for (int x : nums) M = Math.max(M, x);
        boolean[] present = new boolean[M + 1];
        for (int x : nums) present[x] = true;
        int[] smallest = new int[M + 1];             // smallest divisor in the array
        for (int d = 1; d <= M; d++) {
            if (!present[d] || smallest[d] > 0) continue;
            for (int x = d; x <= M; x += d)
                if (smallest[x] == 0) smallest[x] = d;
        }
        long sum = 0;
        for (int x : nums) sum += smallest[x];
        return sum;
    }
}
