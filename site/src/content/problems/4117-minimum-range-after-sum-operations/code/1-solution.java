class Solution {
    public int minRange(int a, int b, int c) {
        int[] v = {a, b, c};
        Arrays.sort(v);
        return Math.min(v[2] - v[0], v[1]);
    }
}
