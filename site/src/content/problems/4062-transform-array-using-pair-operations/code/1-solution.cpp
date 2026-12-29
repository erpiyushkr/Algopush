class Solution {
public:
    bool canTransform(vector<int>& source, vector<int>& target) {
        long long difference = 0;
        for (size_t i = 0; i < source.size(); i++) {
            difference += (long long)source[i] - target[i];
        }
        return difference == 0;
    }
};
