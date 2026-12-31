class Solution {
    public int minOperations(String s1, String s2) {
        int n = s1.length(), cost = 0;
        if (n == 1 && s1.equals("1") && s2.equals("0")) return -1;
        for (int i = 0; i < n; i++) {
            if (s1.charAt(i) == s2.charAt(i)) continue;
            if (s1.charAt(i) == '0') {
                cost++;                               // set one position
            } else if (i + 1 < n && s1.charAt(i + 1) == '1' && s2.charAt(i + 1) == '0') {
                cost++;                               // two at once
                i++;
            } else {
                cost += 2;                            // needs help from a neighbour
            }
        }
        return cost;
    }
}
