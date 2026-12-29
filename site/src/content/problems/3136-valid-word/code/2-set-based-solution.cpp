#include <unordered_set>
#include <cctype>

class Solution {
public:
    bool isValid(string word) {
        if (word.size() < 3) return false;

        unordered_set<char> vowels = {'a', 'e', 'i', 'o', 'u'};
        bool hasVowel = false;
        bool hasConsonant = false;

        for (char c : word) {
            if (isdigit(c)) continue;
            if (!isalpha(c)) return false;

            char lowerC = tolower(c);
            if (vowels.count(lowerC)) {
                hasVowel = true;
            } else {
                hasConsonant = true;
            }
        }

        return hasVowel && hasConsonant;
    }
};
