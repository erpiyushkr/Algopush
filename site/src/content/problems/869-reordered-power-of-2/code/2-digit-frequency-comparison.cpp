class Solution {
public:
    bool reorderedPowerOf2(int n) {
        // Get digit frequency of input n
        vector<int> freqN(10, 0);
        string s = to_string(n);
        for (char c : s) {
            freqN[c - '0']++;
        }

        // Compare with all powers of 2
        for (int i = 0; i <= 29; i++) {
            long power = 1L << i;
            string t = to_string(power);
            if (t.size() != s.size()) continue;

            vector<int> freqPower(10, 0);
            for (char c : t) {
                freqPower[c - '0']++;
            }

            if (freqN == freqPower) return true;
        }

        return false;
    }
};
