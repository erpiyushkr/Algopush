class Solution {
public:
    int countStaircase(vector<int>& nums) {
        int n = nums.size(), answer = 0;
        for (int l = 0; l < n; l++) {
            unordered_map<int, pair<int, int>> info;   // value -> {rank, count}
            int good = 0;
            for (int r = l; r < n; r++) {
                auto it = info.find(nums[r]);
                if (it == info.end()) {
                    int rank = info.size() + 1;
                    it = info.emplace(nums[r], make_pair(rank, 0)).first;
                }
                auto& [rank, count] = it->second;
                if (count == rank) good--;
                count++;
                if (count == rank) good++;
                if (good == (int)info.size()) answer++;
            }
        }
        return answer;
    }
};
