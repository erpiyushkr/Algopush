class Solution {
    public boolean canMakeSubsequence(String s, String t) {
        int n = s.length(), exact = 0, changed = 0;   // matched letters of s
        for (char c : t.toCharArray()) {
            if (s.charAt(changed) == c) changed++;
            changed = Math.max(changed, exact + 1);   // replace s[exact] by c
            if (s.charAt(exact) == c) exact++;
            if (changed == n) return true;            // changed is never behind exact
        }
        return false;
    }
}
