class Solution {
public:
    long long maxRatings(vector<vector<int>>& units) {
        long long sum = 0;
        if (units[0].size() == 1) {
            for (auto& device : units) sum += device[0];
            return sum;
        }
        int smallest = INT_MAX, smallestSecond = INT_MAX;
        for (auto& device : units) {
            int first = INT_MAX, second = INT_MAX;       // two smallest units
            for (int x : device) {
                if (x < first) {
                    second = first;
                    first = x;
                } else {
                    second = min(second, x);
                }
            }
            sum += second;
            smallest = min(smallest, first);
            smallestSecond = min(smallestSecond, second);
        }
        return sum - smallestSecond + smallest;          // the collector
    }
};
