class Solution:
    def isValid(self, word: str) -> bool:
        if len(word) < 3:
            return False

        has_vowel = False
        has_consonant = False
        vowels = "aeiou"

        for char in word:
            if char.isdigit():
                continue
            elif char.isalpha():
                lower_char = char.lower()
                if lower_char in vowels:
                    has_vowel = True
                else:
                    has_consonant = True
            else:
                # Invalid character found
                return False

        return has_vowel and has_consonant
