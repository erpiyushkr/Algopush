class Solution {
    public int minimumLength(String s) {
        int seen = 0, odd = 0;
        for (char c : s.toCharArray()) {
            int bit = 1 << (c - 'a');
            seen |= bit;  // the character appears
            odd ^= bit;   // flip the parity of its count
        }
        return 2 * Integer.bitCount(seen) - Integer.bitCount(odd);
    }
}
