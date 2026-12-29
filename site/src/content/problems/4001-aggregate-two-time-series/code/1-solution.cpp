class Solution {
public:
    vector<vector<int>> aggregateTimeSeries(vector<vector<int>>& series1, vector<vector<int>>& series2) {
        size_t i = 0, j = 0;
        vector<vector<int>> answer;
        while (i < series1.size() || j < series2.size()) {
            int t1 = i < series1.size() ? series1[i][0] : INT_MAX;
            int t2 = j < series2.size() ? series2[j][0] : INT_MAX;
            int t = min(t1, t2), sum = 0;
            // the current entry is the next available value
            if (i < series1.size()) sum += series1[i][1];
            if (j < series2.size()) sum += series2[j][1];
            answer.push_back({t, sum});
            if (t1 == t) i++;
            if (t2 == t) j++;
        }
        return answer;
    }
};
