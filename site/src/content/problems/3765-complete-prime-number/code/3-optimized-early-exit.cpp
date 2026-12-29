class Solution {
public:

    bool isPrime(int num) {
        if (num <= 1) return false;
        if (num == 2 || num == 3) return true;
        if (num % 2 == 0 || num % 3 == 0) return false;

        // 6k ± 1 optimization
        for (int i = 5; i * i <= num; i += 6) {
            if (num % i == 0 || num % (i + 2) == 0) {
                return false;
            }
        }
        return true;
    }

    bool completePrime(int num) {
        string s = to_string(num);
        int n = s.length();

        unordered_set<int> checked;

        // Check prefixes with early exit
        for (int i = 0; i < n; i++) {
            int prefix = stoi(s.substr(0, i + 1));
            if (checked.find(prefix) == checked.end()) {
                if (!isPrime(prefix)) return false;
                checked.insert(prefix);
            }
        }

        // Check suffixes with early exit and reuse checked results
        for (int i = n - 1; i >= 0; i--) {
            int suffix = stoi(s.substr(i));
            if (checked.find(suffix) == checked.end()) {
                if (!isPrime(suffix)) return false;
                checked.insert(suffix);
            }
        }

        return true;
    }
};
