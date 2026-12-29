class Solution {

    // Helper function to count vowels in a substring [start, end)
    private int countVowelsInRange(char[] chars, int start, int end) {
        int count = 0;
        for (int i = start; i < end; i++) {
            char c = chars[i];
            if (c == 'a' || c == 'e' || c == 'i' ||
                c == 'o' || c == 'u') {
                count++;
            }
        }
        return count;
    }

    // Helper to reverse a substring [start, end) in place
    private void reverseSubstring(char[] chars, int start, int end) {
        int left = start, right = end - 1;
        while (left < right) {
            char temp = chars[left];
            chars[left] = chars[right];
            chars[right] = temp;
            left++;
            right--;
        }
    }

    public String reverseWords(String s) {
        // Convert to char array for in-place modification
        char[] chars = s.toCharArray();
        int n = chars.length;

        // Find end of first word
        int firstWordEnd = 0;
        while (firstWordEnd < n && chars[firstWordEnd] != ' ') {
            firstWordEnd++;
        }

        // Count vowels in first word
        int firstWordVowelCount = countVowelsInRange(chars, 0, firstWordEnd);

        // Process remaining words
        int wordStart = firstWordEnd + 1;  // Start of next word

        while (wordStart < n) {
            // Find end of current word
            int wordEnd = wordStart;
            while (wordEnd < n && chars[wordEnd] != ' ') {
                wordEnd++;
            }

            // Count vowels in current word
            int currentVowelCount = countVowelsInRange(chars, wordStart, wordEnd);

            // Reverse if vowel count matches
            if (currentVowelCount == firstWordVowelCount) {
                reverseSubstring(chars, wordStart, wordEnd);
            }

            // Move to next word
            wordStart = wordEnd + 1;
        }

        return new String(chars);
    }
}
