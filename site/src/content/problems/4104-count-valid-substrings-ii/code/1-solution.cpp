class Solution {
public:
    long long countValidSubstrings(string s) {
        long long total = 0;
        int a = 0, ab = 0, abc = 0;      // latest start of each piece, 0 = not found
        for (int i = 1; i <= (int) s.size(); i++) {
            char c = s[i - 1];
            if (c == 'a') a = i;
            else if (c == 'b') ab = a;
            else abc = ab;
            total += i - abc;            // starts after abc are valid
        }
        return total;
    }
};
