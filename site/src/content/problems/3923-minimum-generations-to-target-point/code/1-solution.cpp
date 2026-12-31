class Solution {
public:
    int minGenerations(vector<vector<int>>& points, vector<int>& target) {
        vector<bool> known(343);
        vector<vector<int>> all = points;
        auto id = [](const vector<int>& p) { return p[0] * 49 + p[1] * 7 + p[2]; };
        for (auto& p : points) known[id(p)] = true;

        size_t freshFrom = 0;                    // new points start here
        for (int round = 0; ; round++) {
            if (known[id(target)]) return round;
            size_t end = all.size();
            for (size_t i = freshFrom; i < end; i++)
                for (size_t j = 0; j < end; j++) {
                    vector<int> c(3);
                    for (int t = 0; t < 3; t++) c[t] = (all[i][t] + all[j][t]) / 2;
                    if (!known[id(c)]) { known[id(c)] = true; all.push_back(c); }
                }
            if (all.size() == end) return -1;    // nothing new
            freshFrom = end;
        }
    }
};
