class Solution {
public:
    int minOperations(vector<int>& nums, int sum) {
        const int FAR = 1e9;
        vector<int> cost(sum + 1, FAR);
        cost[0] = 0;
        for (int x : nums) {
            vector<int> next = cost;
            auto use = [&](int v, int price) {
                for (int s = v; s <= sum; s++)
                    next[s] = min(next[s], cost[s - v] + price);
            };
            for (int v = x, p = 0; v > 0; v /= 2, p++) use(v, p);
            for (int v = 2 * x, p = 1; v <= sum; v *= 2, p++) use(v, p);
            cost = next;
        }
        return cost[sum] >= FAR ? -1 : cost[sum];
    }
};
