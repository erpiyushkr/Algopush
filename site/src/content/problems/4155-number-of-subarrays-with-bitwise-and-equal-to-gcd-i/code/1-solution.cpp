class Solution {
public:
    long long countSubarrays(vector<int>& nums) {
        struct Group { int a, g; long long count; };
        vector<Group> groups;
        long long total = 0;
        for (int x : nums) {
            vector<Group> next;
            groups.push_back({x, x, 1});          // the subarray [x]
            for (auto [a, g, c] : groups) {
                a &= x;
                g = gcd(g, x);
                if (!next.empty() && next.back().a == a && next.back().g == g) next.back().count += c;
                else next.push_back({a, g, c});
            }
            for (auto& e : next) if (e.a == e.g) total += e.count;
            groups = move(next);
        }
        return total;
    }
};
