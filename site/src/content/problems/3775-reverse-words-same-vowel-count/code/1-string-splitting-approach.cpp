class Solution {
public:

    // Helper function to count vowels in a word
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

    string reverseWords(string s) {
        // Split the string by spaces
        vector<string> words;
        stringstream ss(s);
        string word;

        while (ss >> word) {
            words.push_back(word);
        }

        // Count vowels in first word
        int firstWordVowelCount = countVowels(words[0]);

        // Process remaining words
        for (int i = 1; i < words.size(); i++) {
            if (countVowels(words[i]) == firstWordVowelCount) {
                // Reverse the word
                reverse(words[i].begin(), words[i].end());
            }
        }

        // Join words back together
        string result;
        for (int i = 0; i < words.size(); i++) {
            if (i > 0) result += " ";
            result += words[i];
        }

        return result;
    }
};
