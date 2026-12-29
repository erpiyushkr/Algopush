class Solution {
public:
    int minDeletion(string s, int k) {
        unordered_map<char, int> freq;
        for(char c : s) freq[c]++;

        vector<char> chars;
        for(auto& [ch, _] : freq) chars.push_back(ch);

        int min_del = INT_MAX;
        int m = chars.size();

        for(int mask = 0; mask < (1 << m); ++mask) {
            int bits = __builtin_popcount(mask);
            if(bits > k) continue;

            int sum = 0;
            for(int i = 0; i < m; ++i) {
                if(mask & (1 << i)) sum += freq[chars[i]];
            }
            min_del = min(min_del, (int)s.size() - sum);
        }
        return min_del;
    }
};
