class Solution {
public:
    vector<long long> earliestActivationTimes(int n, vector<vector<int>>& edges, vector<int>& requiredSignals) {
        vector<vector<pair<int, int>>> out(n);
        for (auto& e : edges) out[e[0]].push_back({e[1], e[2]});
        vector<long long> time(n, -1);
        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> signals;
        auto activate = [&](int u, long long now) {
            time[u] = now;
            for (auto [v, delay] : out[u]) signals.push({now + delay, v});
        };
        activate(0, 0);
        while (!signals.empty()) {
            auto [now, v] = signals.top();
            signals.pop();
            if (time[v] == -1 && --requiredSignals[v] == 0) activate(v, now);
        }
        return time;
    }
};
