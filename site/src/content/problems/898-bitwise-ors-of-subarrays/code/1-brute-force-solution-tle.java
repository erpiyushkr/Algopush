class Solution {
    public int subarrayBitwiseORs(int[] arr) {
        Set<Integer> st = new HashSet<>();
        int n = arr.length;

        for (int i = 0; i < n; i++) {
            int val = 0;
            for (int j = i; j < n; j++) {
                val |= arr[j];
                st.add(val);
            }
        }
        return st.size();
    }
}
