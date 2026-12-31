class Solution {
    public String sortVowels(String s) {
        int[] count = new int[128], first = new int[128];
        List<Character> found = new ArrayList<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if ("aeiou".indexOf(c) < 0) continue;
            if (count[c]++ == 0) {
                first[c] = i;
                found.add(c);
            }
        }
        found.sort((a, b) -> count[a] != count[b] ? count[b] - count[a]
                                                  : first[a] - first[b]);
        StringBuilder order = new StringBuilder();
        for (char c : found) order.append(String.valueOf(c).repeat(count[c]));

        char[] result = s.toCharArray();
        int next = 0;
        for (int i = 0; i < result.length; i++)
            if ("aeiou".indexOf(result[i]) >= 0) result[i] = order.charAt(next++);
        return new String(result);
    }
}
