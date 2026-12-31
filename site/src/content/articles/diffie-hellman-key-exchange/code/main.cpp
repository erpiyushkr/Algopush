#include <cstdint>
#include <iostream>
using namespace std;

// base ^ exponent % modulus, with repeated squaring (modulus below 2^32)
uint64_t power(uint64_t base, uint64_t exponent, uint64_t modulus) {
    uint64_t result = 1;
    base %= modulus;
    while (exponent) {
        if (exponent & 1) result = result * base % modulus;
        base = base * base % modulus;
        exponent >>= 1;
    }
    return result;
}

void exchange() {
    const uint64_t p = 47, g = 5;          // public
    const uint64_t a = 9, b = 14;          // private: Asha and Ben
    uint64_t fromAsha = power(g, a, p);    // 40 goes over the line
    uint64_t fromBen = power(g, b, p);     // 27 goes over the line
    cout << fromAsha << " " << fromBen << "\n";
    cout << power(fromBen, a, p) << "\n";  // Asha: 34
    cout << power(fromAsha, b, p) << "\n"; // Ben:  34
}
