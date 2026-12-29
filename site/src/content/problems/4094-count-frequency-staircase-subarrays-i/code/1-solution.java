class Solution {
    public int countStaircase(int[] nums) {
        int n = nums.length, answer = 0;
        for (int l = 0; l < n; l++) {
            Map<Integer, int[]> info = new HashMap<>();   // value -> {rank, count}
            int good = 0;
            for (int r = l; r < n; r++) {
                int[] cur = info.get(nums[r]);
                if (cur == null) {
                    cur = new int[]{info.size() + 1, 0};
                    info.put(nums[r], cur);
                }
                if (cur[1] == cur[0]) good--;
                cur[1]++;
                if (cur[1] == cur[0]) good++;
                if (good == info.size()) answer++;
            }
        }
        return answer;
    }
}
