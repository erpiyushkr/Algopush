class Solution {
    public int countGoodRotations(int[] nums) {
        int n = nums.length, half = n / 2, answer = 0;
        long total = 0, window = 0;
        for (int i = 0; i < n; i++) {
            total += nums[i];
            if (i < half) window += nums[i];
        }
        for (int i = 0; i < n; i++) {
            if (2 * window > total) answer++;
            window += nums[(i + half) % n] - nums[i];
        }
        return answer;
    }
}
