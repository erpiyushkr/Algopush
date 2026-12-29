class Solution {
    public String makeFancyString(String s) {
        char[] chars = s.toCharArray();
        int writer = 0, count = 0;
        for (int reader = 0; reader < chars.length; reader++) {
            if (reader > 0 && chars[reader] == chars[reader-1]) {
                count++;
            } else {
                count = 1;
            }
            if (count < 3) {
                chars[writer++] = chars[reader];
            }
        }
        return new String(chars, 0, writer);
    }
}
