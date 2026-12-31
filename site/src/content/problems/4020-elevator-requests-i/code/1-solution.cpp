class Solution {
public:
    int elevatorRequests(int n, vector<int>& requests) {
        int floor = 0, time = 0;
        for (int next : requests) {
            time += abs(next - floor);
            floor = next;
        }
        return time;
    }
};
