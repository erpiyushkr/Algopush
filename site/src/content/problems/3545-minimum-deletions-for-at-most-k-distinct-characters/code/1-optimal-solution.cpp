class Solution {
public:
    int minDeletion(string s, int k) {
        unordered_map<char, int> freq;
        for(char c : s) freq[c]++;

        vector<int> counts;
        for(auto& [ch, cnt] : freq) counts.push_back(cnt);

        sort(counts.rbegin(), counts.rend());

        int total = 0;
        for(int i = k; i < counts.size(); ++i) {
            total += counts[i];
        }
        return total;
    }
};
