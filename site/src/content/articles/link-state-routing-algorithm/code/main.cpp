#include <queue>
#include <tuple>
#include <vector>
using namespace std;

// links[r] holds {neighbour, cost}. Result: {cost, next router} per target.
vector<pair<int, int>> forwardingTable(const vector<vector<pair<int, int>>>& links, int start) {
    vector<pair<int, int>> table(links.size(), {-1, -1});
    priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, greater<>> heap;
    heap.push({0, start, start});
    while (!heap.empty()) {
        auto [cost, router, first] = heap.top();
        heap.pop();
        if (table[router].first >= 0) continue;        // already finished
        table[router] = {cost, first};
        for (auto& [neighbour, extra] : links[router])
            if (table[neighbour].first < 0)
                heap.push({cost + extra, neighbour, router == start ? neighbour : first});
    }
    return table;
}
