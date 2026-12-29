class Solution {
public:
    int mirrorDistance(int n) {
        string str_n = to_string(n);
        int left = 0, right = str_n.length() - 1;

        while (left < right) {
            swap(str_n[left], str_n[right]);
            left++;
            right--;
        }

        int reversed_n = stoi(str_n);
        return abs(n - reversed_n);
    }
};
