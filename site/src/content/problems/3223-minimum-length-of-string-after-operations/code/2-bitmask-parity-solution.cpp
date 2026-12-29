class Solution {
public:
    int minimumLength(string s) {
        int seen = 0, odd = 0;
        for (char c : s) {
            int bit = 1 << (c - 'a');
            seen |= bit;  // the character appears
            odd ^= bit;   // flip the parity of its count
        }
        return 2 * __builtin_popcount(seen) - __builtin_popcount(odd);
    }
};
