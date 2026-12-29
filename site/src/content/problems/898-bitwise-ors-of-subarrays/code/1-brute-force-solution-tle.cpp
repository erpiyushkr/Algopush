class Solution {
public:
    int subarrayBitwiseORs(vector<int>& arr) {
        unordered_set<int> st;
        int n = arr.size();

        for (int i = 0; i < n; i++) {
            int val = 0;
            for (int j = i; j < n; j++) {
                val |= arr[j];
                st.insert(val);
            }
        }
        return st.size();
    }
};
