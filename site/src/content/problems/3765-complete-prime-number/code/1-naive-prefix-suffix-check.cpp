class Solution {
public:

    bool isPrime(int num) {
        if (num <= 1) return false;
        if (num == 2) return true;
        if (num % 2 == 0) return false;

        for (int i = 3; i * i <= num; i += 2) {
            if (num % i == 0) return false;
        }
        return true;
    }

    bool completePrime(int num) {
        string s = to_string(num);
        int n = s.length();

        // Check all prefixes
        string prefix = "";
        for (int i = 0; i < n; i++) {
            prefix += s[i];
            int val = stoi(prefix);
            if (!isPrime(val)) return false;
        }

        // Check all suffixes
        string suffix = "";
        for (int i = n - 1; i >= 0; i--) {
            suffix = s[i] + suffix;
            int val = stoi(suffix);
            if (!isPrime(val)) return false;
        }

        return true;
    }
};
