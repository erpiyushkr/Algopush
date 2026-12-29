class Solution {
public:
    int countSpecialIntegers(vector<int>& nums) {
        struct Info { int last, gap = 0, count = 1; bool ok = true; };
        unordered_map<int, Info> info;
        for (int i = 0; i < (int)nums.size(); i++) {
            auto it = info.find(nums[i]);
            if (it == info.end()) {
                info[nums[i]].last = i;
                continue;
            }
            Info& cur = it->second;
            int gap = i - cur.last;
            if (cur.count == 1) cur.gap = gap;
            else if (cur.gap != gap) cur.ok = false;
            cur.last = i;
            cur.count++;
        }
        int answer = 0;
        for (auto& [value, cur] : info) answer += cur.ok && cur.count >= 3;
        return answer;
    }
};
