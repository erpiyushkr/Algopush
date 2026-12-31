class Solution {
    public boolean[] transformStr(String s, String[] strs) {
        int n = s.length(), ones = 0;
        for (char c : s.toCharArray()) if (c == '1') ones++;
        boolean[] answer = new boolean[strs.length];
        for (int k = 0; k < strs.length; k++) {
            String p = strs[k];
            int marks = 0, need = ones;
            for (int i = 0; i < n; i++) {
                if (p.charAt(i) == '?') marks++;
                if (p.charAt(i) == '1') need--;
            }
            boolean ok = need >= 0 && need <= marks;
            int zeros = marks - need, lead = 0;      // first marks become 0
            for (int i = 0; ok && i < n; i++) {
                boolean one = p.charAt(i) == '1' || (p.charAt(i) == '?' && zeros-- <= 0);
                lead += (s.charAt(i) == '1' ? 1 : 0) - (one ? 1 : 0);
                ok = lead >= 0;
            }
            answer[k] = ok;
        }
        return answer;
    }
}
