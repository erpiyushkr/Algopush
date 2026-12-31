class Solution {
    public boolean canRemoveAll(int[] types, int[] colors, int[] groupSize) {
        Deque<int[]> stack = new ArrayDeque<>();   // {type, color, count}
        for (int i = 0; i < types.length; i++) {
            int[] top = stack.peek();
            if (top == null || top[0] != types[i] || top[1] != colors[i]) {
                top = new int[]{types[i], colors[i], 0};
                stack.push(top);
            }
            if (++top[2] == groupSize[types[i]]) stack.pop();   // full group
        }
        return stack.isEmpty();
    }
}
