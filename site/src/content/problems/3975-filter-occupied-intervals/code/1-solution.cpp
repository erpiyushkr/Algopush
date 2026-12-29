class Solution {
public:
    vector<vector<int>> filterOccupiedIntervals(vector<vector<int>>& occupiedIntervals, int freeStart, int freeEnd) {
        sort(occupiedIntervals.begin(), occupiedIntervals.end());
        vector<vector<int>> merged, answer;
        for (auto& v : occupiedIntervals) {
            if (!merged.empty() && v[0] <= merged.back()[1] + 1) {
                merged.back()[1] = max(merged.back()[1], v[1]);
            } else {
                merged.push_back(v);
            }
        }
        for (auto& v : merged) {
            int leftEnd = min(v[1], freeStart - 1), rightStart = max(v[0], freeEnd + 1);
            if (v[0] <= leftEnd) answer.push_back({v[0], leftEnd});
            if (rightStart <= v[1]) answer.push_back({rightStart, v[1]});
        }
        return answer;
    }
};
