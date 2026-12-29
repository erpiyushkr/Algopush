class Solution {
    public int countSpecialIntegers(int[] nums) {
        // value -> {last index, gap (-1 = broken), count}
        Map<Integer, int[]> info = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int[] cur = info.get(nums[i]);
            if (cur == null) {
                info.put(nums[i], new int[]{i, 0, 1});
                continue;
            }
            int gap = i - cur[0];
            if (cur[2] == 1) cur[1] = gap;
            else if (cur[1] != gap) cur[1] = -1;
            cur[0] = i;
            cur[2]++;
        }
        int answer = 0;
        for (int[] cur : info.values()) {
            if (cur[2] >= 3 && cur[1] != -1) answer++;
        }
        return answer;
    }
}
