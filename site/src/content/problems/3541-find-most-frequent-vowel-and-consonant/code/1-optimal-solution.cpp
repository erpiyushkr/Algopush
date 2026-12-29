class Solution {
public:
    int maxFreqSum(string s) {
        vector<int> freq(26, 0);
        for(char c : s) freq[c-'a']++;

        int max_vowel = 0, max_cons = 0;
        for(int i = 0; i < 26; ++i) {
            char c = 'a' + i;
            if(c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                max_vowel = max(max_vowel, freq[i]);
            } else {
                max_cons = max(max_cons, freq[i]);
            }
        }
        return max_vowel + max_cons;
    }
};
