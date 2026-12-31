class Solution {
    public long countValidSubstrings(String s) {
        long total = 0;
        int last = -1;                       // start of the last "abc"
        for (int i = 0; i < s.length(); i++) {
            if (i >= 2 && s.startsWith("abc", i - 2)) last = i - 2;
            total += i - last;
        }
        return total;
    }
}
