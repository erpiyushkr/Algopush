class Solution {
    public int subarrayBitwiseORs(int[] arr) {
        Set<Integer> all_ors = new HashSet<>();
        Set<Integer> current = new HashSet<>();

        for (int num : arr) {
            Set<Integer> temp = new HashSet<>();
            temp.add(num);

            // Combine with previous ORs
            for (int val : current) {
                temp.add(val | num);
            }

            current = temp;
            all_ors.addAll(current);
        }

        return all_ors.size();
    }
}
