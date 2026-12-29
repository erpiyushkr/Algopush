class Solution {
public:
    int minPenalty(int period, vector<int>& lights, vector<int>& arrivalTime) {
        int green = *max_element(lights.begin(), lights.end());
        int penalty = 0;
        for (int t : arrivalTime) {
            int r = t % period;                    // position in the cycle
            if (r >= green) penalty = max(penalty, period - r);
        }
        return penalty;
    }
};
