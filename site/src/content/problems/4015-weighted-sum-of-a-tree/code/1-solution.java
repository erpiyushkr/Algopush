class Solution {
    public long weightedSum(int[] parent, int[] nums) {
        int n = parent.length;
        List<Integer>[] children = new List[n];
        for (int i = 0; i < n; i++) children[i] = new ArrayList<>();
        for (int i = 1; i < n; i++) children[parent[i]].add(i);

        long running = 0, answer = 0;
        List<Integer> level = List.of(0);
        while (!level.isEmpty()) {
            List<Integer> next = new ArrayList<>();
            for (int node : level) {
                running += nums[node];
                next.addAll(children[node]);
            }
            answer += running;              // all nodes seen so far count again
            level = next;
        }
        return answer;
    }
}
