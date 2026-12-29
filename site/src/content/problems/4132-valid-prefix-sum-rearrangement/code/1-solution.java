class Solution {
    public int[] rearrangeArray(int[] nums, long k) {
        int n = nums.length, i = 0;
        long sum = 0;
        while (i < n) {
            sum += nums[i];
            if (sum == k) break;
            i++;
        }
        if (i == n) return nums;            // k is never reached
        if (i == n - 1) return new int[0];  // the total is k

        for (int j = i + 1; j < n; j++) {
            if (nums[j] != nums[i]) return swap(nums, i, j);
        }
        for (int j = 0; j < i; j++) {
            if (nums[j] != nums[i]) return swap(nums, j, i + 1);
        }
        return new int[0];                  // all values are equal
    }

    private int[] swap(int[] nums, int a, int b) {
        int t = nums[a];
        nums[a] = nums[b];
        nums[b] = t;
        return nums;
    }
}
