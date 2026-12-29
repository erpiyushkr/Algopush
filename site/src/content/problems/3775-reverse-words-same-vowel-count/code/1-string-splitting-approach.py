class Solution:

    def count_vowels(self, word: str) -> int:
        # Helper function to count vowels in a word
        vowels = set(['a', 'e', 'i', 'o', 'u'])
        count = 0
        for c in word:
            if c in vowels:
                count += 1
        return count

    def reverseWords(self, s: str) -> str:
        # Split the string by spaces
        words = s.split()

        # Count vowels in first word
        first_word_vowel_count = self.count_vowels(words[0])

        # Process remaining words
        for i in range(1, len(words)):
            if self.count_vowels(words[i]) == first_word_vowel_count:
                # Reverse the word
                words[i] = words[i][::-1]

        # Join words back together
        return " ".join(words)
