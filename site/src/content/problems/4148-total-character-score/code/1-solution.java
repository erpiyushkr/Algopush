class Solution {
    public int calculateScore(String word, String chars, int[] limits) {
        int[] count = new int[26];
        for (char c : word.toCharArray()) count[c - 'a']++;
        int score = 0;
        for (int i = 0; i < limits.length; i++)
            score += Math.min(count[chars.charAt(i) - 'a'], limits[i]);
        return score;
    }
}
