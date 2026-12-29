import java.util.Set;
import java.util.HashSet;

class Solution {
    public boolean isValid(String word) {
        if (word.length() < 3) return false;

        Set<Character> vowels = new HashSet<>();
        vowels.add('a'); vowels.add('e'); vowels.add('i');
        vowels.add('o'); vowels.add('u');

        boolean hasVowel = false;
        boolean hasConsonant = false;

        for (char c : word.toCharArray()) {
            if (Character.isDigit(c)) continue;
            if (!Character.isLetter(c)) return false;

            char lowerC = Character.toLowerCase(c);
            if (vowels.contains(lowerC)) {
                hasVowel = true;
            } else {
                hasConsonant = true;
            }
        }

        return hasVowel && hasConsonant;
    }
}
