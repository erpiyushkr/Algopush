class Solution {
public:
    string decryptMessage(string s) {
        string result;
        int n = s.size(), i = 0;
        while (i < n) {
            int start = i;
            while (s[i] != '#') i++;
            int end = i++;                     // skip '#'

            int key = 0;
            while (i < n && s[i] != ' ') {
                key = (key * 10 + (s[i] - '0')) % 26;
                i++;
            }
            for (int j = start; j < end; j++) {
                result += char('a' + (s[j] - 'a' - key + 26) % 26);
            }
            if (i < n) {
                result += ' ';
                i++;                           // skip the space
            }
        }
        return result;
    }
};
