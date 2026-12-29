class Solution {
    public List<List<Integer>> findDisappearedNumbers(int[] nums, int lower, int upper) {
        boolean[] present = new boolean[100001];
        for (int x : nums) present[x] = true;

        List<List<Integer>> answer = new ArrayList<>();
        for (int x = lower; x <= upper; x++) {
            if (present[x]) continue;
            int start = x;
            while (x <= upper && !present[x]) x++;
            answer.add(List.of(start, x - 1));   // x is present or past the end
        }
        return answer;
    }
}
