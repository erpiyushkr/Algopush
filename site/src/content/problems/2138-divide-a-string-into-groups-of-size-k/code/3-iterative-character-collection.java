class Solution {
    public String[] divideString(String s, int k, char fill) {
        List<String> res = new ArrayList<>();
        StringBuilder current = new StringBuilder();

        for (char c : s.toCharArray()) {
            current.append(c);
            if (current.length() == k) {
                res.add(current.toString());
                current = new StringBuilder();
            }
        }

        if (current.length() > 0) {
            while (current.length() < k) {
                current.append(fill);
            }
            res.add(current.toString());
        }

        return res.toArray(new String[0]);
    }
}
