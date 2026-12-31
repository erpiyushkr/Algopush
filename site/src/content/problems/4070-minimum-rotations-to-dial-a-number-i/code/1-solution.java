class Solution {
    public int minRotations(String s) {
        int total = 0;
        char at = '0';
        for (char c : s.toCharArray()) {
            int d = Math.abs(c - at);
            total += Math.min(d, 10 - d);
            at = c;
        }
        return total;
    }
}
