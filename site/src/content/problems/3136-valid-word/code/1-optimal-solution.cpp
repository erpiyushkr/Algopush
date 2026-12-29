class Solution {
public:
    bool isValid(string word) {
        if (word.length() < 3) return false;

        bool hasVowel = false;
        bool hasConsonant = false;

        for (char c : word) {
            if (isdigit(c)) {
                // Digits are always valid but don't affect vowel/consonant checks
                continue;
            }
            else if (isalpha(c)) {
                char lowerC = tolower(c);
                if (lowerC == 'a' || lowerC == 'e' || lowerC == 'i' || lowerC == 'o' || lowerC == 'u') {
                    hasVowel = true;
                } else {
                    hasConsonant = true;
                }
            }
            else {
                // Invalid character found
                return false;
            }
        }

        return hasVowel && hasConsonant;
    }
};
