class Solution {
    public int minFlips(String s) {
        int n = s.length(), ones = 0;
        for (char c : s.toCharArray()) ones += c - '0';
        int zeros = n - ones;
        int keep = 1;                                 // ones that may stay
        if (n > 1 && s.charAt(0) == '1' && s.charAt(n - 1) == '1') keep = 2;
        return Math.min(zeros, Math.max(0, ones - keep));
    }
}
