class Solution {
    public int countConsistent(int[] nums) {
        int n = nums.length, answer = 0;
        for (int l = 0; l < n; l++) {
            int both = nums[l], low = nums[l];
            for (int r = l; r < n; r++) {
                both &= nums[r];
                low = Math.min(low, nums[r]);
                if (both == low) answer++;
            }
        }
        return answer;
    }
}
