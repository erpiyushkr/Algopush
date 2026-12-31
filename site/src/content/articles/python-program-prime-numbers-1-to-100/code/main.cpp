#include <iostream>
#include <vector>
using namespace std;

vector<int> primesUpTo(int limit) {
    vector<bool> prime(limit + 1, true);
    vector<int> result;
    for (int p = 2; p <= limit; p++) {
        if (!prime[p]) continue;
        result.push_back(p);
        for (long long m = 1LL * p * p; m <= limit; m += p)
            prime[m] = false;                   // cross out
    }
    return result;
}
