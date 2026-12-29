class Solution {
    public String[] divideString(String s, int k, char fill) {
        int n = s.length();
        int groups = (n + k - 1) / k; // Ceiling division
        String[] res = new String[groups];

        for (int i = 0; i < groups; i++) {
            int start = i * k;
            int end = Math.min(start + k, n);
            res[i] = s.substring(start, end);

            if (res[i].length() < k) {
                res[i] += String.valueOf(fill).repeat(k - res[i].length());
            }
        }
        return res;
    }
}
