class Solution {
    public long minOperations(int[] nums) {
        long answer = 0;
        for (int i = 1; i < nums.length; i++) {
            answer += Math.max(0, nums[i - 1] - nums[i]);   // size of the drop
        }
        return answer;
    }
}
