class Solution {
public:
    long long countIntersectingIntervals(vector<vector<int>>& intervals) {
        long long n = intervals.size(), apart = 0;
        vector<int> starts, ends;
        for (auto& v : intervals) {
            starts.push_back(v[0]);
            ends.push_back(v[1]);
        }
        sort(starts.begin(), starts.end());
        sort(ends.begin(), ends.end());

        int j = 0;                        // intervals that end before this start
        for (int start : starts) {
            while (ends[j] < start) j++;
            apart += j;
        }
        return n * (n - 1) / 2 - apart;
    }
};
