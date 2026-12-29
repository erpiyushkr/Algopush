class Solution {
public:
    int mirrorDistance(int n) {
        int temp = 0;
        int num = n;

        while (num) {
            int digit = num % 10;
            temp = temp * 10 + digit;
            num /= 10;
        }

        return abs(n - temp);
    }
};
