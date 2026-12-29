class Solution {
    public long countPairs(int[] nums, int d) {
        int n = nums.length;
        int[] digitSum = new int[n];
        for (int i = 0; i < n; i++) {
            for (int x = nums[i]; x > 0; x /= 10) digitSum[i] += x % 10;
        }

        long answer = 0;
        int[] count = new int[82];           // digit sums go up to 81
        for (int j = d; j < n; j++) {
            count[digitSum[j - d]]++;        // index j - d is now far enough
            answer += count[digitSum[j]];
        }
        return answer;
    }
}
