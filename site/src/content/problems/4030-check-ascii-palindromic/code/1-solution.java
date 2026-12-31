class Solution {
    public boolean isPalindromic(String s) {
        for (int i = 0, j = s.length() - 1; i <= j; i++, j--)
            if (mirror(s.charAt(i)) != s.charAt(j)) return false;
        return true;
    }

    private int mirror(int x) {         // the 8 bits in reverse order
        int y = 0;
        for (int b = 0; b < 8; b++, x >>= 1) y = y << 1 | (x & 1);
        return y;
    }
}
