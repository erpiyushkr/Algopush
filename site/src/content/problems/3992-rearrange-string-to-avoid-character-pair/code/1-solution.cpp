class Solution {
public:
    string rearrangeString(string s, char x, char y) {
        string first, middle, last;
        for (char c : s)
            (c == y ? first : c == x ? last : middle) += c;
        return first + middle + last;
    }
};
