class Solution {
public:
    vector<bool> transformStr(string s, vector<string>& strs) {
        int ones = count(s.begin(), s.end(), '1');
        vector<bool> answer;
        for (const string& p : strs) {
            int marks = count(p.begin(), p.end(), '?');
            int need = ones - count(p.begin(), p.end(), '1');
            bool ok = need >= 0 && need <= marks;
            int zeros = marks - need, lead = 0;      // first marks become 0
            for (size_t i = 0; ok && i < s.size(); i++) {
                bool one = p[i] == '1' || (p[i] == '?' && zeros-- <= 0);
                lead += (s[i] == '1') - one;
                ok = lead >= 0;
            }
            answer.push_back(ok);
        }
        return answer;
    }
};
