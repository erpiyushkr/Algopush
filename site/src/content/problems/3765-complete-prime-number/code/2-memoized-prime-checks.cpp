class Solution {
public:

    unordered_map<int, bool> memo;

    bool isPrime(int num) {
        if (memo.find(num) != memo.end()) {
            return memo[num];
        }

        if (num <= 1) {
            memo[num] = false;
            return false;
        }
        if (num == 2) {
            memo[num] = true;
            return true;
        }
        if (num % 2 == 0) {
            memo[num] = false;
            return false;
        }

        for (int i = 3; i * i <= num; i += 2) {
            if (num % i == 0) {
                memo[num] = false;
                return false;
            }
        }

        memo[num] = true;
        return true;
    }

    bool completePrime(int num) {
        string s = to_string(num);
        int n = s.length();

        unordered_set<int> numbersToCheck;

        // Collect all prefixes
        string prefix = "";
        for (int i = 0; i < n; i++) {
            prefix += s[i];
            numbersToCheck.insert(stoi(prefix));
        }

        // Collect all suffixes
        string suffix = "";
        for (int i = n - 1; i >= 0; i--) {
            suffix = s[i] + suffix;
            numbersToCheck.insert(stoi(suffix));
        }

        // Check all unique numbers
        for (int number : numbersToCheck) {
            if (!isPrime(number)) {
                return false;
            }
        }

        return true;
    }
};
