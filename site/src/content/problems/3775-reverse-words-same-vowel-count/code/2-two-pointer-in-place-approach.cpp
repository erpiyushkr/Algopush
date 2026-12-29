class Solution {
public:

    // Helper function to count vowels in a substring [start, end)
    int countVowelsInRange(const string& s, int start, int end) {
        int count = 0;
        for (int i = start; i < end; i++) {
            char c = s[i];
            if (c == 'a' || c == 'e' || c == 'i' ||
                c == 'o' || c == 'u') {
                count++;
            }
        }
        return count;
    }

    // Helper to reverse a substring [start, end) in place
    void reverseSubstring(string& s, int start, int end) {
        int left = start, right = end - 1;
        while (left < right) {
            swap(s[left], s[right]);
            left++;
            right--;
        }
    }

    string reverseWords(string s) {
        int n = s.length();

        // Find end of first word
        int firstWordEnd = 0;
        while (firstWordEnd < n && s[firstWordEnd] != ' ') {
            firstWordEnd++;
        }

        // Count vowels in first word
        int firstWordVowelCount = countVowelsInRange(s, 0, firstWordEnd);

        // Process remaining words
        int wordStart = firstWordEnd + 1;  // Start of next word

        while (wordStart < n) {
            // Find end of current word
            int wordEnd = wordStart;
            while (wordEnd < n && s[wordEnd] != ' ') {
                wordEnd++;
            }

            // Count vowels in current word
            int currentVowelCount = countVowelsInRange(s, wordStart, wordEnd);

            // Reverse if vowel count matches
            if (currentVowelCount == firstWordVowelCount) {
                reverseSubstring(s, wordStart, wordEnd);
            }

            // Move to next word
            wordStart = wordEnd + 1;
        }

        return s;
    }
};
