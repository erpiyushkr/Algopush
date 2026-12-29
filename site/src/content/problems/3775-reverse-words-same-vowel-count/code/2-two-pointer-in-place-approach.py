class Solution:

    def reverseWords(self, s: str) -> str:
        # Python strings are immutable, so we need to build result
        result = []
        n = len(s)

        # Find end of first word
        first_word_end = 0
        while first_word_end < n and s[first_word_end] != ' ':
            first_word_end += 1

        # Count vowels in first word
        first_word = s[:first_word_end]
        vowels = set(['a', 'e', 'i', 'o', 'u'])
        first_word_vowel_count = sum(1 for c in first_word if c in vowels)

        # Add first word to result
        result.append(first_word)

        # Process remaining words
        word_start = first_word_end + 1

        while word_start < n:
            # Find end of current word
            word_end = word_start
            while word_end < n and s[word_end] != ' ':
                word_end += 1

            # Get current word
            current_word = s[word_start:word_end]

            # Count vowels in current word
            current_vowel_count = sum(1 for c in current_word if c in vowels)

            # Add word to result (reversed if vowel count matches)
            if current_vowel_count == first_word_vowel_count:
                result.append(current_word[::-1])
            else:
                result.append(current_word)

            # Move to next word
            word_start = word_end + 1

        return " ".join(result)
