class Solution {
    public boolean canTransform(int[] source, int[] target) {
        long difference = 0;
        for (int i = 0; i < source.length; i++) {
            difference += (long) source[i] - target[i];
        }
        return difference == 0;
    }
}
