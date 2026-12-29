class Solution {
public:
    bool checkDivisibility(int n) {
        string num_str = to_string(n);
        int sum = 0;
        int product = 1;

        for (char c : num_str) {
            int digit = c - '0';
            sum += digit;
            product *= digit;
        }

        int total = sum + product;
        return (n % total == 0);
    }
};
