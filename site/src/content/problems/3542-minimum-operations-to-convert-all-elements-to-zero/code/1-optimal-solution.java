class Solution {
    public int minOperations(int[] nums) {
        Deque<Integer> open = new ArrayDeque<>();  // strictly increasing values
        int operations = 0;

        for (int num : nums) {
            // A smaller number ends every larger open value
            while (!open.isEmpty() && open.peek() > num) {
                open.pop();
            }
            if (num == 0) continue;
            // An equal value on top is covered by the same operation
            if (open.isEmpty() || open.peek() < num) {
                open.push(num);
                operations++;
            }
        }

        return operations;
    }
}
