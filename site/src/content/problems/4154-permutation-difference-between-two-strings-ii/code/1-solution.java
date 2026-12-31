class Solution {
    private final int[] diff = new int[26];
    private long waiting = 0;

    public long findPermutationDifference(String s, String t) {
        long total = 0;
        for (int i = 0; i < s.length(); i++) {
            change(s.charAt(i), 1);
            change(t.charAt(i), -1);
            total += waiting;   // one step for every open pair
        }
        return total;
    }

    private void change(char c, int by) {
        int k = c - 'a';
        waiting -= Math.abs(diff[k]);
        diff[k] += by;
        waiting += Math.abs(diff[k]);
    }
}
