class Solution {
    public int[] countOppositeParity(int[] nums) {
        int[] answer = new int[nums.length];
        int[] seen = new int[2];                 // even, odd
        for (int i = nums.length - 1; i >= 0; i--) {
            int p = nums[i] % 2;
            answer[i] = seen[1 - p];
            seen[p]++;
        }
        return answer;
    }
}
