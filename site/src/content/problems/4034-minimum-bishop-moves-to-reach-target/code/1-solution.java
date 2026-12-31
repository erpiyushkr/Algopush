class Solution {
    public int minBishopMoves(int[] source, int[] target) {
        int rows = Math.abs(source[0] - target[0]);
        int cols = Math.abs(source[1] - target[1]);
        if ((rows + cols) % 2 == 1) return -1;   // different colours
        return rows == cols ? 1 : 2;
    }
}
