class Solution {
    public String[] createGrid(int m, int n) {
        String[] grid = new String[m];
        Arrays.fill(grid, "#".repeat(n - 1) + ".");         // free last column
        grid[0] = ".".repeat(n);                            // free first row
        return grid;
    }
}
