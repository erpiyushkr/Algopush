class Solution {
    public String rearrangeString(String s, char x, char y) {
        StringBuilder first = new StringBuilder();
        StringBuilder middle = new StringBuilder();
        StringBuilder last = new StringBuilder();
        for (char c : s.toCharArray())
            (c == y ? first : c == x ? last : middle).append(c);
        return first.append(middle).append(last).toString();
    }
}
