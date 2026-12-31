#include <list>
#include <unordered_map>
#include <vector>
using namespace std;

int lru(const vector<int>& pages, size_t frames) {
    list<int> order;                                  // front = least recently used
    unordered_map<int, list<int>::iterator> where;
    int faults = 0;
    for (int page : pages) {
        auto it = where.find(page);
        if (it != where.end()) {
            order.erase(it->second);                  // it moves to the back
        } else {
            faults++;
            if (order.size() == frames) {
                where.erase(order.front());
                order.pop_front();
            }
        }
        order.push_back(page);
        where[page] = prev(order.end());
    }
    return faults;
}
