import java.util.*;

class Solution {

    // Helper function to count vowels in a word
    private int countVowels(String word) {
        int count = 0;
        for (char c : word.toCharArray()) {
            if (c == 'a' || c == 'e' || c == 'i' ||
                c == 'o' || c == 'u') {
                count++;
            }
        }
        return count;
    }

    public String reverseWords(String s) {
        // Split the string by spaces
        String[] words = s.split(" ");

        // Count vowels in first word
        int firstWordVowelCount = countVowels(words[0]);

        // Process remaining words
        for (int i = 1; i < words.length; i++) {
            if (countVowels(words[i]) == firstWordVowelCount) {
                // Reverse the word
                words[i] = new StringBuilder(words[i]).reverse().toString();
            }
        }

        // Join words back together
        return String.join(" ", words);
    }
}
