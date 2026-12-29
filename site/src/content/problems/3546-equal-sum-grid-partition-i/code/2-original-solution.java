class Solution {
    public boolean canPartitionGrid(int[][] grid) {
        int total = 0;
        for(int[] row : grid) {
            for(int num : row) {
                total += num;
            }
        }

        if(total % 2 != 0) return false;
        int target = total / 2;

        int rowSum = 0;
        for(int i = 0; i < grid.length; i++) {
            for(int num : grid[i]) {
                rowSum += num;
            }
            if(rowSum == target && i != grid.length-1) {
                return true;
            }
        }

        int n = grid[0].length;
        int[] colSums = new int[n];
        for(int j = 0; j < n; j++) {
            for(int i = 0; i < grid.length; i++) {
                colSums[j] += grid[i][j];
            }
        }

        int colPrefix = 0;
        for(int j = 0; j < n; j++) {
            colPrefix += colSums[j];
            if(colPrefix == target && j != n-1) {
                return true;
            }
        }

        return false;
    }
}
