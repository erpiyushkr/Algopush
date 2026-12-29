class Solution {
public:

    // Helper to count vowels in a string
    int countVowels(const string& word) {
        int count = 0;
        for (char c : word) {
            if (c == 'a' || c == 'e' || c == 'i' ||
                c == 'o' || c == 'u') {
                count++;
            }
        }
        return count;
    }

    // Helper to reverse a string
    string reverseString(const string& word) {
        string reversed = word;
        reverse(reversed.begin(), reversed.end());
        return reversed;
    }

    string reverseWords(string s) {
        string result;
        string currentWord;
        int wordIndex = 0;
        int firstWordVowelCount = -1;  // Will be set when we process first word

        // Add a space at the end to handle last word uniformly
        s += ' ';

        for (char c : s) {
            if (c == ' ') {
                // End of a word
                if (!currentWord.empty()) {
                    int vowelCount = countVowels(currentWord);

                    if (wordIndex == 0) {
                        // First word - just store vowel count
                        firstWordVowelCount = vowelCount;
                        result += currentWord;
                    } else {
                        // Subsequent words - add space then word (maybe reversed)
                        result += ' ';
                        if (vowelCount == firstWordVowelCount) {
                            result += reverseString(currentWord);
                        } else {
                            result += currentWord;
                        }
                    }

                    currentWord.clear();
                    wordIndex++;
                }
            } else {
                // Add character to current word
                currentWord += c;
            }
        }

        return result;
    }
};
