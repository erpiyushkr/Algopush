class Solution {
public:
    int maxFreqSum(string s) {
        unordered_map<char, int> freq;
        for(char c : s) freq[c]++;

        int max_vowel = 0, max_cons = 0;
        for(auto& [c, count] : freq) {
            if(c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                max_vowel = max(max_vowel, count);
            } else {
                max_cons = max(max_cons, count);
            }
        }
        return max_vowel + max_cons;
    }
};
