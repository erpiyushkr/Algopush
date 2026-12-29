class Solution {
    private final Map<Integer, Integer> parent = new HashMap<>();

    public int minOperations(int[] nums) {
        int n = nums.length, answer = 0;
        for (int x : nums) parent.put(x, x);
        for (int i = 0; i < n / 2; i++) {
            int a = find(nums[i]), b = find(nums[n - 1 - i]);
            if (a != b) {
                parent.put(a, b);
                answer++;
            }
        }
        return answer;
    }

    private int find(int x) {
        while (parent.get(x) != x) {
            parent.put(x, parent.get(parent.get(x)));   // shorten the path
            x = parent.get(x);
        }
        return x;
    }
}
