class Solution {
    public int countRatioSubarrays(int[] nums, int a, int b) {
        int n = nums.length, answer = 0;
        for (int l = 0; l < n; l++) {
            int balance = 0;                     // even * b - odd * a
            for (int r = l; r < n; r++) {
                balance += nums[r] % 2 == 0 ? b : -a;
                if (balance <= 0) answer++;
            }
        }
        return answer;
    }
}
