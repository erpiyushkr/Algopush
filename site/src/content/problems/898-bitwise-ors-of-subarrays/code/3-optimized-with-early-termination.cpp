class Solution {
public:
    int subarrayBitwiseORs(vector<int>& arr) {
        unordered_set<int> all_ors;
        unordered_set<int> current;
        int last_size = 0;

        for (int num : arr) {
            unordered_set<int> temp;
            temp.insert(num);

            for (int val : current) {
                temp.insert(val | num);
            }

            // Early termination if no new ORs
            if (temp.size() == last_size && temp == current) {
                continue;
            }

            last_size = temp.size();
            current = temp;
            all_ors.insert(current.begin(), current.end());
        }

        return all_ors.size();
    }
};
