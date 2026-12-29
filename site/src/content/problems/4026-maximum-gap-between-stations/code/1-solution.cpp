class Solution {
public:
    int maximumGap(string skill, string station) {
        int n = skill.size();
        vector<int> first(n);
        for (int i = 0, j = 0; i < n; j++) {
            if (station[j] == skill[i]) first[i++] = j;      // earliest station
        }

        int best = 0;
        for (int i = n - 1, j = station.size() - 1; i > 0; j--) {
            if (station[j] != skill[i]) continue;
            best = max(best, j - first[i - 1]);              // j is the latest station
            i--;
        }
        return best;
    }
};
