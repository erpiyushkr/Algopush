class Solution {
public:
    int passwordStrength(string password) {
        unordered_set<char> seen(password.begin(), password.end());
        int points = 0;
        for (char c : seen) {
            if (islower(c)) points += 1;
            else if (isupper(c)) points += 2;
            else if (isdigit(c)) points += 3;
            else points += 5;
        }
        return points;
    }
};
