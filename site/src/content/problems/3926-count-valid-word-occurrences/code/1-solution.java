class Solution {
    public int[] countWordOccurrences(String[] chunks, String[] queries) {
        String s = " " + String.join("", chunks) + " ";   // a separator at both ends
        Map<String, Integer> count = new HashMap<>();
        StringBuilder word = new StringBuilder();
        for (int i = 1; i < s.length(); i++) {
            char c = s.charAt(i);
            boolean joins = c == '-' && letter(s.charAt(i - 1)) && letter(s.charAt(i + 1));
            if (letter(c) || joins) {
                word.append(c);
            } else if (word.length() > 0) {
                count.merge(word.toString(), 1, Integer::sum);
                word.setLength(0);
            }
        }
        int[] answer = new int[queries.length];
        for (int i = 0; i < queries.length; i++) answer[i] = count.getOrDefault(queries[i], 0);
        return answer;
    }

    private boolean letter(char c) {
        return c >= 'a' && c <= 'z';
    }
}
