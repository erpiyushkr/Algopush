class Solution {
public:
    vector<int> countWordOccurrences(vector<string>& chunks, vector<string>& queries) {
        string s = " ";                              // a separator at both ends
        for (auto& c : chunks) s += c;
        s += " ";
        unordered_map<string, int> count;
        string word;
        for (size_t i = 1; i < s.size(); i++) {
            bool joins = s[i] == '-' && islower(s[i - 1]) && islower(s[i + 1]);
            if (islower(s[i]) || joins) {
                word += s[i];
            } else if (!word.empty()) {
                count[word]++;
                word.clear();
            }
        }
        vector<int> answer;
        for (auto& q : queries) {
            auto it = count.find(q);
            answer.push_back(it == count.end() ? 0 : it->second);
        }
        return answer;
    }
};
