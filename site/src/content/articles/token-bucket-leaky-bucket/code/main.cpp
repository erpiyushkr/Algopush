#include <algorithm>
#include <vector>
using namespace std;

vector<int> tokenBucket(const vector<int>& arrivals, int capacity, int rate) {
    int tokens = capacity;
    vector<int> sent;
    for (size_t second = 0; second < arrivals.size(); second++) {
        if (second > 0) tokens = min(capacity, tokens + rate);
        int passed = min(arrivals[second], tokens);
        tokens -= passed;
        sent.push_back(passed);        // the rest is dropped
    }
    return sent;
}

vector<int> leakyBucket(const vector<int>& arrivals, int capacity, int rate) {
    int waiting = 0;
    vector<int> sent;
    for (int packets : arrivals) {
        waiting = min(capacity, waiting + packets);   // overflow is dropped
        int out = min(waiting, rate);
        waiting -= out;
        sent.push_back(out);
    }
    return sent;
}
