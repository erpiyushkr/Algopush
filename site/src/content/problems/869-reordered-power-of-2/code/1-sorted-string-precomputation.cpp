class Solution {
public:
    bool reorderedPowerOf2(int n) {
        // Precompute all powers of 2 from 2^0 to 2^29
        set<string> powerSet;
        for (int i = 0; i <= 29; i++) {
            long num = 1L << i;
            string s = to_string(num);
            sort(s.begin(), s.end());
            powerSet.insert(s);
        }

        // Process input n
        string t = to_string(n);
        sort(t.begin(), t.end());
        return powerSet.find(t) != powerSet.end();
    }
};
