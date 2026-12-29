class Solution {
public:
    vector<string> divideString(string s, int k, char fill) {
        vector<string> res;
        int n = s.length();
        int completeGroups = n / k;

        // Process complete groups
        for (int i = 0; i < completeGroups; i++) {
            res.push_back(s.substr(i * k, k));
        }

        // Handle last group
        if (n % k != 0) {
            string last = s.substr(completeGroups * k);
            while (last.length() < k) {
                last += fill;
            }
            res.push_back(last);
        }
        return res;
    }
};
