class Solution {
    private int digitSum(int x) {
        int sum = 0;
        while (x > 0) {
            sum += x % 10;
            x /= 10;
        }
        return sum;
    }

    public int minSwaps(int[] nums) {
        int n = nums.length;
        int[][] sortedNums = new int[n][2];

        for (int i = 0; i < n; i++) {
            sortedNums[i][0] = nums[i];
            sortedNums[i][1] = i;
        }

        Arrays.sort(sortedNums, (a, b) -> {
            int sumA = digitSum(a[0]);
            int sumB = digitSum(b[0]);
            if (sumA != sumB) return sumA - sumB;
            return a[0] - b[0];
        });

        boolean[] visited = new boolean[n];
        int swaps = 0;

        for (int i = 0; i < n; i++) {
            if (visited[i] || sortedNums[i][1] == i) continue;

            int cycleSize = 0;
            int j = i;
            while (!visited[j]) {
                visited[j] = true;
                j = sortedNums[j][1];
                cycleSize++;
            }
            swaps += (cycleSize - 1);
        }
        return swaps;
    }
}
