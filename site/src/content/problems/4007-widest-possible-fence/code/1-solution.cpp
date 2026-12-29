class Solution {
public:
    int maximumWidth(vector<int>& planks) {
        map<long long, int> count;
        for (int p : planks) count[p]++;
        vector<pair<long long, int>> groups(count.begin(), count.end());

        unordered_map<long long, int> width;          // target height -> planks
        for (auto& [height, c] : groups) width[height] = c;
        for (size_t i = 0; i < groups.size(); i++) {
            auto [a, ca] = groups[i];
            width[2 * a] += ca / 2;
            for (size_t j = i + 1; j < groups.size(); j++) {
                width[a + groups[j].first] += min(ca, groups[j].second);
            }
        }

        int best = 0;
        for (auto& [height, w] : width) best = max(best, w);
        return best;
    }
};
