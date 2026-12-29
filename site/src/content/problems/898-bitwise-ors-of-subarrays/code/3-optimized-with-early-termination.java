class Solution {
    public int subarrayBitwiseORs(int[] arr) {
        Set<Integer> all_ors = new HashSet<>();
        Set<Integer> current = new HashSet<>();
        int last_size = 0;

        for (int num : arr) {
            Set<Integer> temp = new HashSet<>();
            temp.add(num);

            for (int val : current) {
                temp.add(val | num);
            }

            // Early termination if no new ORs
            if (temp.size() == last_size && temp.equals(current)) {
                continue;
            }

            last_size = temp.size();
            current = temp;
            all_ors.addAll(current);
        }

        return all_ors.size();
    }
}
