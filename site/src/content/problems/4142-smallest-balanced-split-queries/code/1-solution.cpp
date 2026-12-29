class Solution {
public:
    vector<int> balancedSplits(string s, vector<string>& queries) {
        vector<int> first(26, -1), last(26, -1);
        for (int i = 0; i < (int)s.size(); i++) {
            int c = s[i] - 'a';
            if (first[c] == -1) first[c] = i;
            last[c] = i;
        }

        vector<int> answer;
        for (const string& q : queries) {
            vector<int> events;
            for (int c = q[0] - 'a'; c <= q[1] - 'a'; c++) {
                if (first[c] == -1) continue;
                events.push_back(first[c]);
                events.push_back(last[c]);
            }
            if (events.empty()) {
                answer.push_back(0);
                continue;
            }
            sort(events.begin(), events.end());
            int m = events.size() / 2;
            answer.push_back(events[m - 1] < events[m] ? events[m - 1] : -1);
        }
        return answer;
    }
};
