class Solution {
    public int[] minCost(int[] nums, int[][] queries) {
        int n = nums.length;
        int[] right = new int[n], left = new int[n];
        for (int i = 0; i + 1 < n; i++) {
            int gap = nums[i + 1] - nums[i];
            // i + 1 is closest to i if the gap on the other side is larger
            boolean goRight = i == 0 || gap < nums[i] - nums[i - 1];
            boolean goLeft = i + 2 == n || gap <= nums[i + 2] - nums[i + 1];
            right[i + 1] = right[i] + (goRight ? 1 : gap);
            left[i + 1] = left[i] + (goLeft ? 1 : gap);
        }
        int[] answer = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int l = queries[j][0], r = queries[j][1];
            answer[j] = l <= r ? right[r] - right[l] : left[l] - left[r];
        }
        return answer;
    }
}
