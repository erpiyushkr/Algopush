class Solution {
    int seconds(const string& t) {
        int h = stoi(t.substr(0, 2)), m = stoi(t.substr(3, 2)), s = stoi(t.substr(6, 2));
        return (h * 60 + m) * 60 + s;
    }

public:
    int secondsBetweenTimes(string startTime, string endTime) {
        return seconds(endTime) - seconds(startTime);
    }
};
