class Solution {
    public int calculateScore(int a, int b) {
        int s1 = Integer.bitCount(a), s2 = Integer.bitCount(b);
        return s1 >= s2 ? s1 * s2 : s2 / s1;
    }
}
