from string import ascii_lowercase as letters

class Solution:
    def decryptMessage(self, s: str) -> str:
        words = []
        for token in s.split():
            word, key = token.split('#')
            cut = -int(key) % 26
            table = str.maketrans(letters, letters[cut:] + letters[:cut])
            words.append(word.translate(table))
        return ' '.join(words)
