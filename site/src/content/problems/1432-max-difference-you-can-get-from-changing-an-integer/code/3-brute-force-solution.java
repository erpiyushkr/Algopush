class Solution {
    public int maxDiff(int num) {
        String s = String.valueOf(num);
        int maxVal = Integer.MIN_VALUE;
        int minVal = Integer.MAX_VALUE;

        for (char x = '0'; x <= '9'; x++) {
            for (char y = '0'; y <= '9'; y++) {
                StringBuilder sb = new StringBuilder();
                for (char c : s.toCharArray()) {
                    if (c == x) sb.append(y);
                    else sb.append(c);
                }
                String t = sb.toString();
                if (t.charAt(0) == '0') continue;
                int val = Integer.parseInt(t);
                if (val > maxVal) maxVal = val;
                if (val < minVal) minVal = val;
            }
        }

        return maxVal - minVal;
    }
}
