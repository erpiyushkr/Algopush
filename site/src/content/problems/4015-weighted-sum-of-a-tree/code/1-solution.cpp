class Solution {
public:
    long long weightedSum(vector<int>& parent, vector<int>& nums) {
        int n = parent.size();
        vector<vector<int>> children(n);
        for (int i = 1; i < n; i++) children[parent[i]].push_back(i);

        long long running = 0, answer = 0;
        vector<int> level = {0};
        while (!level.empty()) {
            vector<int> next;
            for (int node : level) {
                running += nums[node];
                for (int child : children[node]) next.push_back(child);
            }
            answer += running;              // all nodes seen so far count again
            level.swap(next);
        }
        return answer;
    }
};
