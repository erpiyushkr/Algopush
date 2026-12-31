class Solution {
    public int[] rearrangeArray(int[] nums) {
        Map<Integer, Integer> seen = new HashMap<>();
        List<int[]> order = new ArrayList<>();   // {round, value}
        for (int x : nums) order.add(new int[]{seen.merge(x, 1, Integer::sum), x});
        order.sort((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);
        int[] ans = new int[nums.length];
        for (int i = 0; i < ans.length; i++) ans[i] = order.get(i)[1];
        return ans;
    }
}
