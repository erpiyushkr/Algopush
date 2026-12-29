class Solution {
    public String[] divideString(String s, int k, char fill) {
        int n = s.length();
        int groups = (n + k - 1) / k; // Ceiling division
        String[] res = new String[groups];

        // Process each group
        for (int i = 0; i < groups; i++) {
            int start = i * k;
            int end = Math.min(start + k, n);
            String group = s.substring(start, end);

            // Pad if necessary
            if (group.length() < k) {
                group += String.valueOf(fill).repeat(k - group.length());
            }
            res[i] = group;
        }
        return res;
    }
}
