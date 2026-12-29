class Solution {

    public String reverseWords(String s) {
        StringBuilder result = new StringBuilder();
        StringBuilder currentWord = new StringBuilder();
        int wordIndex = 0;
        int firstWordVowelCount = -1;  // Will be set when we process first word

        // Add a space at the end to handle last word uniformly
        s = s + " ";

        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);

            if (c == ' ') {
                // End of a word
                if (currentWord.length() > 0) {
                    String word = currentWord.toString();
                    int vowelCount = countVowels(word);

                    if (wordIndex == 0) {
                        // First word - just store vowel count
                        firstWordVowelCount = vowelCount;
                        result.append(word);
                    } else {
                        // Subsequent words - add space then word (maybe reversed)
                        result.append(' ');
                        if (vowelCount == firstWordVowelCount) {
                            result.append(new StringBuilder(word).reverse().toString());
                        } else {
                            result.append(word);
                        }
                    }

                    currentWord.setLength(0);  // Clear the StringBuilder
                    wordIndex++;
                }
            } else {
                // Add character to current word
                currentWord.append(c);
            }
        }

        return result.toString();
    }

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
}
