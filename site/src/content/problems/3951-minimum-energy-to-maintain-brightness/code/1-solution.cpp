class Solution {
public:
    long long minEnergy(int n, int brightness, vector<vector<int>>& intervals) {
        long long bulbs = (brightness + 2) / 3;
        sort(intervals.begin(), intervals.end());
        long long time = 0, last = -1;               // last covered moment
        for (auto& it : intervals) {
            long long from = max<long long>(it[0], last + 1);
            if (it[1] < from) continue;              // already covered
            time += it[1] - from + 1;
            last = it[1];
        }
        return bulbs * time;
    }
};
