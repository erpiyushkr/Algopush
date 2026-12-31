class Solution {
public:
    int calculateScore(string word, string chars, vector<int>& limits) {
        int count[26] = {};
        for (char c : word) count[c - 'a']++;
        int score = 0;
        for (size_t i = 0; i < chars.size(); i++)
            score += min(count[chars[i] - 'a'], limits[i]);
        return score;
    }
};
