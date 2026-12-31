class Solution {
public:
    string sortVowels(string s) {
        const string vowels = "aeiou";
        map<char, pair<int, int>> info;          // -count, first position
        for (int i = 0; i < (int)s.size(); i++)
            if (vowels.find(s[i]) != string::npos) {
                if (!info.count(s[i])) info[s[i]] = {0, i};
                info[s[i]].first--;
            }
        vector<pair<pair<int, int>, char>> rank;
        for (auto& [c, key] : info) rank.push_back({key, c});
        sort(rank.begin(), rank.end());

        string order;
        for (auto& [key, c] : rank) order += string(-key.first, c);
        int next = 0;
        for (char& c : s)
            if (vowels.find(c) != string::npos) c = order[next++];
        return s;
    }
};
