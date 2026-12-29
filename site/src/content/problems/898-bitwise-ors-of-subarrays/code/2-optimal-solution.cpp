class Solution {
public:
    int subarrayBitwiseORs(vector<int>& arr) {
        unordered_set<int> all_ors;
        unordered_set<int> current;

        for (int num : arr) {
            unordered_set<int> temp;
            temp.insert(num);

            // Combine with previous ORs
            for (int val : current) {
                temp.insert(val | num);
            }

            current = temp;
            all_ors.insert(current.begin(), current.end());
        }

        return all_ors.size();
    }
};
