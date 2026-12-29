class Solution {
    public String[] divideString(String s, int k, char fill) {
        List<String> res = new ArrayList<>();
        int start = 0;
        int end = k - 1;
        int n = s.length();

        while (end < n) {
            res.add(s.substring(start, end + 1));
            start = end + 1;
            end += k;
        }

        if (start < n) {
            String last = s.substring(start);
            while (last.length() < k) {
                last += fill;
            }
            res.add(last);
        }

        return res.toArray(new String[0]);
    }
}
