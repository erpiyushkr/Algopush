class Solution {
public:
    vector<int> countTasks(vector<int>& tasks, vector<int>& shifts) {
        vector<long long> prefix;
        long long sum = 0, worked = 0;
        for (int t : tasks) prefix.push_back(sum += t);

        vector<int> answer;
        for (int shift : shifts) {
            worked += shift;
            if (worked >= sum) {
                answer.push_back(0);
                worked = 0;                       // the next round starts fresh
            } else {
                answer.push_back(prefix.end() - upper_bound(prefix.begin(), prefix.end(), worked));
            }
        }
        return answer;
    }
};
