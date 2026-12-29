class Solution:

    def reverseWords(self, s: str) -> str:
        result = []
        current_word = []
        word_index = 0
        first_word_vowel_count = -1  # Will be set when we process first word
        vowels = set(['a', 'e', 'i', 'o', 'u'])

        # Add a space at the end to handle last word uniformly
        s = s + " "

        for c in s:
            if c == ' ':
                # End of a word
                if current_word:
                    word = ''.join(current_word)
                    vowel_count = sum(1 for ch in word if ch in vowels)

                    if word_index == 0:
                        # First word - just store vowel count
                        first_word_vowel_count = vowel_count
                        result.append(word)
                    else:
                        # Subsequent words - word (maybe reversed)
                        if vowel_count == first_word_vowel_count:
                            result.append(word[::-1])
                        else:
                            result.append(word)

                    current_word.clear()
                    word_index += 1
            else:
                # Add character to current word
                current_word.append(c)

        return " ".join(result)
