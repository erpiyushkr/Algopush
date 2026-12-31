class Solution {
public:
    int countRotations(string s, int k) {
        int n = s.size(), c = 0;
        for (int i = 0; i < n; i++)
            c += s[i] == s[(i + 1) % n];     // the last letter touches the first
        if (k == c) return n - c;
        if (k == c - 1) return c;
        return 0;
    }
};
