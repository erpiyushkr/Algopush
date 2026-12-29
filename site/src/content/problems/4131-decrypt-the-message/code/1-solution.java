class Solution {
    public String decryptMessage(String s) {
        StringBuilder result = new StringBuilder();
        int n = s.length(), i = 0;
        while (i < n) {
            int start = i;
            while (s.charAt(i) != '#') i++;
            int end = i++;                     // skip '#'

            int key = 0;
            while (i < n && s.charAt(i) != ' ') {
                key = (key * 10 + (s.charAt(i) - '0')) % 26;
                i++;
            }
            for (int j = start; j < end; j++) {
                result.append((char) ('a' + (s.charAt(j) - 'a' - key + 26) % 26));
            }
            if (i < n) {
                result.append(' ');
                i++;                           // skip the space
            }
        }
        return result.toString();
    }
}
