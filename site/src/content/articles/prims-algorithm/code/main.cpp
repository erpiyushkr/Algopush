#include <queue>
#include <vector>
using namespace std;

// graph[p] holds {weight, neighbour}. Returns -1 if it is not connected.
long long prim(const vector<vector<pair<int, int>>>& graph) {
    vector<bool> inside(graph.size(), false);
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> heap;
    heap.push({0, 0});
    long long total = 0;
    size_t count = 0;
    while (!heap.empty() && count < graph.size()) {
        auto [weight, point] = heap.top();
        heap.pop();
        if (inside[point]) continue;          // an old, dearer entry
        inside[point] = true;
        total += weight;
        count++;
        for (auto& [w, next] : graph[point])
            if (!inside[next]) heap.push({w, next});
    }
    return count == graph.size() ? total : -1;
}
