class Solution {
public:
    bool threeFibonacciSum(int n) {
        if (n % 2) return false;
        int half = n / 2, a = 1, b = 1;
        while (b < half) {
            int next = a + b;
            a = b;
            b = next;
        }
        return b == half;   // half is the largest of the three terms
    }
};
